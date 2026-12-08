"use client"

import React, { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { useNavigationGuard } from "@/components/providers/navigation-guard"
import { m, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import WorkingPlacesAutocomplete from "@/components/ui/working-places-autocomplete"
import { sanitizePhoneInput, validatePhone, toE164 } from "@/lib/phone"
import { getAdAttribution, getFirstTouch } from "@/lib/ad-attribution"
import {
  calculateTransportPrice,
  transportEstimateRange,
  distanceFromServiceOriginKm,
  POINTS_PER_PALLET,
  SERVICE_RADIUS_KM,
  SELF_DROP_TOKEN_AED,
  type DeliveryMode,
} from "@/lib/transport-pricing"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  User, 
  Package, 
  DollarSign, 
  Check, 
  ArrowRight, 
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Home,
  Sofa,
  Shirt,
  BookOpen,
  Laptop,
  Baby,
  Bike,
  Box,
  Clock,
  Shield,
  Truck,
  Users,
  Package2,
  Warehouse,
  Building2,
  Briefcase,
  Search,
  X,
  Plus,
  Minus,
  Zap,
  Wind,
  Monitor,
  Fish,
  Armchair,
  Car,
  Gamepad2,
  Utensils,
  Tv,
  Volume2,
  Dumbbell,
  Bath,
  Shirt as ShirtIcon,
  Bed,
  ChefHat,
  Coffee,
  Refrigerator,
  Microwave,
  WashingMachine,
  Settings,
  ChevronRight,
  Grid3x3,
  List,
  Filter,
  Eye,
  Star,
  TrendingUp,
  CheckCircle2,
  Circle,
  CalendarDays
} from "lucide-react"
import { toast } from "sonner"

interface ApiItem {
  storage_item_name: string
  aed_item_points: string
  storage_item_point: string // New column for storage points
}

interface ApiResponse {
  status: boolean
  data: ApiItem[]
}

interface SelectedItem {
  name: string
  quantity: number
  price: number
  storagePoints: number // Points per item
}

interface FormData {
  fullName: string
  email: string
  phone: string
  address: string
  /** Coordinates of the picked address; null when typed by hand. */
  pickupLat: number | null
  pickupLng: number | null
  /** Straight-line km from the warehouse; null until an address is picked. */
  distanceKm: number | null
  emirate: string
  floor: string
  liftAvailable: string
  bedrooms: string
  storageType: "short-term" | "long-term" | "business"
  selectedItems: SelectedItem[]
  storageOption?: "closed" | "shared"
  // Added fields for saved data
  customerId?: number
  quotationId?: number
  totalPoints?: number
  totalPallets?: number
  totalsqft?: number
  closedPrice?: number
  sharedPrice?: number
  /** One-time door-to-door transport charge, incl. the flat surcharge. */
  transportPrice?: number
}

// Mirror every quote into our own database. The safestorage.in PHP backend
// drops POST fields it has no column for, so this is the copy that is
// guaranteed complete. Fire-and-forget: a capture failure must never affect
// the customer's quote.
const captureQuotation = (data: Record<string, unknown>) => {
  try {
    fetch('/api/quotations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      keepalive: true,
    }).catch((e) => console.error('[capture] request failed:', e))
  } catch (e) {
    console.error('[capture] could not send:', e)
  }
}

/** Points restored from a resume link can be fractional — display them tidily. */
const roundPoints = (points: number): number => Math.round(points * 10) / 10

// Storage calculation functions
const calculateTotalPoints = (selectedItems: SelectedItem[]): number => {
  return selectedItems.reduce((total, item) => {
    return total + (item.storagePoints * item.quantity)
  }, 0)
}

const calculatePallets = (totalPoints: number): number => {
  // 16 points = 1 pallet. The epsilon keeps a whole pallet whole: points
  // restored from a resume link are spread back over the items by division,
  // and 16.000000000000004 points must not round up to two pallets.
  return Math.ceil(totalPoints / POINTS_PER_PALLET - 1e-9)
}

const calculateSquareFeet = (pallets: number): number => {
  // 1 pallet = 16 sqft
  return pallets * 16
}

/** Shared-storage rate per sqft, before VAT. */
const SHARED_RATE_PER_SQFT_AED = 12
/** UAE VAT. Quoted prices exclude VAT, matching the rest of the site. */
const VAT_RATE = 0.05

// Shared space pricing functions
const calculateSharedSpacePricing = (selectedItems: SelectedItem[]) => {
  const totalPoints = calculateTotalPoints(selectedItems)
  const pallets = calculatePallets(totalPoints)
  const calculatedsqft = calculateSquareFeet(pallets)

  // No minimum billable area — the customer pays for exactly the space their
  // items occupy. (A 30 sqft floor used to be applied here; it made a 16 sqft
  // quote bill as 30 sqft, so the quote email's "16 sq ft at AED 12" line
  // never reconciled with the headline price.)
  const chargeablesqft = calculatedsqft

  // 12 AED per sqft + 5% VAT = 12 AED per sqft inclusive
  const pricePersqft = SHARED_RATE_PER_SQFT_AED
  const pricePersqftInclVat = pricePersqft * (1 + VAT_RATE)
  const subtotal = chargeablesqft * pricePersqft
  const vatAmount = subtotal * VAT_RATE
  const totalCost = Math.round(subtotal + vatAmount)

  return {
    calculatedsqft,
    chargeablesqft,
    pricePersqft,
    pricePersqftInclVat,
    subtotal,
    vatRate: VAT_RATE,
    vatAmount,
    totalCost,
    isMinimumApplied: false
  }
}

// Closed space pricing functions
const calculateClosedSpacePricing = (selectedItems: SelectedItem[]) => {
  const totalPoints = calculateTotalPoints(selectedItems)
  const pallets = calculatePallets(totalPoints)
  const calculatedsqft = calculateSquareFeet(pallets)
  
  // Each container is 30 sqft
  const containerSize = 30
  const pricePerContainer = 700
  
  // Calculate number of containers needed (round up)
  const containersNeeded = Math.ceil(calculatedsqft / containerSize)
  
  // Total sqft provided (containers * 30 sqft each)
  const totalProvidedsqft = containersNeeded * containerSize
  
  // Total cost
  const totalCost = containersNeeded * pricePerContainer
  
  return {
    calculatedsqft,
    containersNeeded,
    containerSize,
    totalProvidedsqft,
    pricePerContainer,
    totalCost
  }
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  pickupLat: null,
  pickupLng: null,
  distanceKm: null,
  emirate: "",
  floor: "",
  liftAvailable: "",
  bedrooms: "",
  storageType: "long-term",
  selectedItems: [],
}

// Clean, professional categories with subtle colors
const categories = [
  { id: "all", name: "All Items", icon: Grid3x3, color: "blue" },
  { id: "furniture", name: "Furniture", icon: Sofa, color: "indigo" },
  { id: "electronics", name: "Electronics", icon: Tv, color: "purple" },
  { id: "bedroom", name: "Bedroom", icon: Bed, color: "pink" },
  { id: "kitchen", name: "Kitchen", icon: Utensils, color: "orange" },
  { id: "appliances", name: "Appliances", icon: Refrigerator, color: "emerald" },
  { id: "sports", name: "Sports & Fitness", icon: Dumbbell, color: "red" },
  { id: "office", name: "Office", icon: Briefcase, color: "slate" },
  { id: "storage", name: "Boxes", icon: Box, color: "amber" },
]

// Function to categorize items
const getCategoryForItem = (itemName: string): string => {
  const name = itemName.toLowerCase()
  
  if (name.includes('sofa') || name.includes('chair') || name.includes('table') || name.includes('cupboard') || name.includes('almirah') || name.includes('wardrobe') || name.includes('bench') || name.includes('stool')) {
    return 'furniture'
  }
  if (name.includes('tv') || name.includes('computer') || name.includes('laptop') || name.includes('monitor') || name.includes('speaker') || name.includes('amplifier') || name.includes('printer') || name.includes('camera')) {
    return 'electronics'
  }
  if (name.includes('bed') || name.includes('mattress') || name.includes('pillow') || name.includes('blanket') || name.includes('quilt')) {
    return 'bedroom'
  }
  if (name.includes('kitchen') || name.includes('utensils') || name.includes('dinner') || name.includes('microwave') || name.includes('oven') || name.includes('mixer') || name.includes('grinder') || name.includes('cooker')) {
    return 'kitchen'
  }
  if (name.includes('refrigerator') || name.includes('fridge') || name.includes('washing machine') || name.includes('ac') || name.includes('air condition') || name.includes('geyser') || name.includes('heater') || name.includes('dryer')) {
    return 'appliances'
  }
  if (name.includes('gym') || name.includes('treadmill') || name.includes('cycle') || name.includes('sports') || name.includes('fitness') || name.includes('dumbbell') || name.includes('exercise')) {
    return 'sports'
  }
  if (name.includes('office') || name.includes('study') || name.includes('desk') || name.includes('computer table')) {
    return 'office'
  }
  if (name.includes('box') || name.includes('trunk') || name.includes('suitcase') || name.includes('bag') || name.includes('container')) {
    return 'storage'
  }
  
  return 'all'
}

// Icon mapping function (enhanced with more specific mappings)
const getItemIcon = (itemName: string) => {
  const name = itemName.toLowerCase()
  
  // Bedroom items
  if (name.includes('bed') || name.includes('cot')) return Bed
  if (name.includes('mattress')) return Bed
  if (name.includes('wardrobe') || name.includes('almirah') || name.includes('cupboard')) return Home
  if (name.includes('dressing')) return Home
  
  // Living room items
  if (name.includes('sofa') || name.includes('couch') || name.includes('settee')) return Sofa
  if (name.includes('chair') || name.includes('recliner')) return Armchair
  if (name.includes('bench') || name.includes('stool')) return Armchair
  if (name.includes('bean bag')) return Armchair
  if (name.includes('table')) return Home
  if (name.includes('tv') || name.includes('television') || name.includes('led')) return Tv
  if (name.includes('stand') && name.includes('tv')) return Tv
  if (name.includes('aquarium')) return Bath
  if (name.includes('bar') && (name.includes('cabinet') || name.includes('counter'))) return Coffee
  if (name.includes('bar chair')) return Armchair
  if (name.includes('bamboo') || name.includes('swing')) return Home
  
  // Audio/Video equipment
  if (name.includes('amplifier') || name.includes('amp') || name.includes('receiver')) return Volume2
  if (name.includes('speaker') || name.includes('music') || name.includes('sound')) return Volume2
  if (name.includes('home theater') || name.includes('home theatre')) return Volume2
  
  // Kitchen appliances
  if (name.includes('refrigerator') || name.includes('fridge') || name.includes('freezer')) return Refrigerator
  if (name.includes('washing machine') || name.includes('washer')) return WashingMachine
  if (name.includes('dishwasher')) return WashingMachine
  if (name.includes('microwave') || name.includes('oven')) return Microwave
  if (name.includes('mixer') || name.includes('grinder') || name.includes('blender')) return Utensils
  if (name.includes('cooker') || name.includes('stove') || name.includes('gas')) return Utensils
  if (name.includes('kitchen') || name.includes('utensils')) return Utensils
  if (name.includes('air fryer') || name.includes('fryer')) return ChefHat
  if (name.includes('coffee') || name.includes('kettle')) return Coffee
  if (name.includes('barbeque') || name.includes('barbecue') || name.includes('bbq')) return ChefHat
  if (name.includes('grill')) return ChefHat
  
  // Cooling & heating appliances
  if (name.includes('air purifier') || name.includes('purifier')) return Wind
  if (name.includes('ac') || name.includes('air condition') || name.includes('split ac')) return Wind
  if (name.includes('cooler') || name.includes('fan')) return Wind
  if (name.includes('heater') || name.includes('geyser')) return Zap
  
  // Electronics
  if (name.includes('laptop')) return Laptop
  if (name.includes('computer') || name.includes('desktop') || name.includes('pc')) return Monitor
  if (name.includes('monitor') || name.includes('screen') || name.includes('display')) return Monitor
  if (name.includes('printer') || name.includes('scanner')) return Settings
  if (name.includes('ups') || name.includes('inverter')) return Zap
  if (name.includes('router') || name.includes('modem')) return Settings
  
  // Exercise & Sports
  if (name.includes('gym') || name.includes('fitness') || name.includes('exercise')) return Dumbbell
  if (name.includes('dumbbell') || name.includes('weight')) return Dumbbell
  if (name.includes('treadmill') || name.includes('elliptical')) return Dumbbell
  if (name.includes('cycle') || name.includes('bike') || name.includes('bicycle')) return Bike
  if (name.includes('badminton') || name.includes('tennis') || name.includes('racket')) return Gamepad2
  if (name.includes('cricket') || name.includes('football') || name.includes('basketball')) return Gamepad2
  if (name.includes('sports')) return Gamepad2
  
  // Vehicles
  if (name.includes('car') || name.includes('vehicle')) return Car
  if (name.includes('motorcycle') || name.includes('scooter')) return Bike
  
  // Kids items
  if (name.includes('pram') || name.includes('walker')) return Baby
  if (name.includes('baby') || name.includes('crib')) return Baby
  if (name.includes('toy') || name.includes('play')) return Baby
  
  // Books and office
  if (name.includes('book') || name.includes('library')) return BookOpen
  if (name.includes('desk') || name.includes('office')) return BookOpen
  
  // Clothing
  if (name.includes('cloth') || name.includes('shirt') || name.includes('dress')) return ShirtIcon
  if (name.includes('shoe') || name.includes('footwear')) return ShirtIcon
  
  // Storage items
  if (name.includes('box') || name.includes('trunk') || name.includes('suitcase')) return Box
  if (name.includes('bag') || name.includes('luggage')) return Box
  if (name.includes('container') || name.includes('storage')) return Box
  
  return Package // Default icon for unmatched items
}

// Get category color classes
const getCategoryColors = (color: string, isSelected: boolean = false) => {
  const colors: Record<string, { bg: string; border: string; text: string; hover: string; selected: string; selectedBg: string; selectedBorder: string }> = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      hover: "hover:bg-blue-100 hover:border-blue-300",
      selected: "bg-blue-100 border-blue-500",
      selectedBg: "bg-blue-100",
      selectedBorder: "border-blue-500"
    },
    indigo: {
      bg: "bg-indigo-50",
      border: "border-indigo-200",
      text: "text-indigo-700",
      hover: "hover:bg-indigo-100 hover:border-indigo-300",
      selected: "bg-indigo-100 border-indigo-500",
      selectedBg: "bg-indigo-100",
      selectedBorder: "border-indigo-500"
    },
    purple: {
      bg: "bg-purple-50",
      border: "border-purple-200",
      text: "text-purple-700",
      hover: "hover:bg-purple-100 hover:border-purple-300",
      selected: "bg-purple-100 border-purple-500",
      selectedBg: "bg-purple-100",
      selectedBorder: "border-purple-500"
    },
    pink: {
      bg: "bg-pink-50",
      border: "border-pink-200",
      text: "text-pink-700",
      hover: "hover:bg-pink-100 hover:border-pink-300",
      selected: "bg-pink-100 border-pink-500",
      selectedBg: "bg-pink-100",
      selectedBorder: "border-pink-500"
    },
    orange: {
      bg: "bg-orange-50",
      border: "border-orange-200",
      text: "text-orange-700",
      hover: "hover:bg-orange-100 hover:border-orange-300",
      selected: "bg-orange-100 border-orange-500",
      selectedBg: "bg-orange-100",
      selectedBorder: "border-orange-500"
    },
    emerald: {
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-700",
      hover: "hover:bg-emerald-100 hover:border-emerald-300",
      selected: "bg-emerald-100 border-emerald-500",
      selectedBg: "bg-emerald-100",
      selectedBorder: "border-emerald-500"
    },
    red: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-700",
      hover: "hover:bg-red-100 hover:border-red-300",
      selected: "bg-red-100 border-red-500",
      selectedBg: "bg-red-100",
      selectedBorder: "border-red-500"
    },
    slate: {
      bg: "bg-slate-50",
      border: "border-slate-200",
      text: "text-slate-700",
      hover: "hover:bg-slate-100 hover:border-slate-300",
      selected: "bg-slate-100 border-slate-500",
      selectedBg: "bg-slate-100",
      selectedBorder: "border-slate-500"
    },
    amber: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      text: "text-amber-700",
      hover: "hover:bg-amber-100 hover:border-amber-300",
      selected: "bg-amber-100 border-amber-500",
      selectedBg: "bg-amber-100",
      selectedBorder: "border-amber-500"
    }
  }
  return colors[color] || colors.blue
}

export default function QuotePage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  // Set when the page was opened from a quotation-email resume link.
  const [resumedQuote, setResumedQuote] = useState<{ name: string; booked: boolean } | null>(null)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  // Step 1 shows only name / phone / email first; the pickup details appear once those three are
  // valid, so every visitor leaves at least a contact. Sticky: it never re-hides if they edit a field.
  const [showPickupFields, setShowPickupFields] = useState(false)
  useEffect(() => {
    if (showPickupFields) return
    const ok =
      formData.fullName.trim().length >= 2 &&
      !validatePhone(formData.phone) &&
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    if (ok) setShowPickupFields(true)
  }, [formData.fullName, formData.phone, formData.email, showPickupFields])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [apiItems, setApiItems] = useState<ApiItem[]>([])
  const [apiEmirates, setApiEmirates] = useState<{ city_slug: string; city_name: string }[]>([])
  const [filteredItems, setFilteredItems] = useState<ApiItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [isLoadingItems, setIsLoadingItems] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showPickupDateModal, setShowPickupDateModal] = useState(false)
  const [selectedPickupDate, setSelectedPickupDate] = useState("")
  const [selectedStorageOption, setSelectedStorageOption] = useState<"closed" | "shared" | null>(null)
  // How goods reach the warehouse: we collect, or the customer drops off.
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("transport")
  const [showMobileItemsModal, setShowMobileItemsModal] = useState(false)

  // Auto-select shared storage when reaching step 3
  useEffect(() => {
    if (currentStep === 3 && !selectedStorageOption) {
      setSelectedStorageOption('shared')
    }
  }, [currentStep, selectedStorageOption])

  // Load UAE emirates from the backend (sourced from ss_city, country_code='AE')
  useEffect(() => {
    fetch('https://safestorage.in/back/app/get_dubai_emirates?country=AE')
      .then((r) => r.json())
      .then((d) => { if (d && d.status && Array.isArray(d.data)) setApiEmirates(d.data) })
      .catch(() => {})
  }, [])

  // distanceKm is derived, never written by a handler: it depends on BOTH the
  // picked coordinates and the selected emirate, and those are set by different
  // controls (the address autocomplete fires in the same tick as the emirate
  // auto-detect, and the dropdown can be changed afterwards). Recomputing here
  // means the out-of-area check always reflects the emirate currently selected,
  // and a resumed quotation gets its stored distance re-measured too.
  useEffect(() => {
    setFormData((prev) => {
      const next =
        prev.pickupLat !== null && prev.pickupLng !== null
          ? distanceFromServiceOriginKm(prev.pickupLat, prev.pickupLng, prev.emirate)
          : null
      return prev.distanceKm === next ? prev : { ...prev, distanceKm: next }
    })
  }, [formData.pickupLat, formData.pickupLng, formData.emirate])

  // ── Partial / abandoned-lead capture ──────────────────────────────────────
  // If a visitor fills ANY one of name / phone / email and then leaves the page
  // (closes the tab, backgrounds the app, navigates away) before completing the
  // quote, capture what they typed so the sales team can follow up. Mirrors the
  // India front-end's save_frontend_leads_contact() behaviour.
  const formDataRef = useRef(formData)
  formDataRef.current = formData
  const lastPartialSigRef = useRef<string>("")

  const sendPartialLead = React.useCallback(() => {
    const fd = formDataRef.current
    const name = (fd.fullName || "").trim()
    // Never beacon a phone that failed validation — the visitor may have left
    // mid-typing, and a half-number in the CRM is worse than an empty column.
    const phone = validatePhone(fd.phone) ? "" : (fd.phone || "").trim()
    const email = (fd.email || "").trim()

    // Nothing worth saving.
    if (!name && !phone && !email) return

    // Already saved as a full lead (customer created on step 2 → 3) — skip.
    if (fd.customerId) return

    // Don't beacon the same data twice.
    const sig = `${name}|${phone}|${email}`
    if (sig === lastPartialSigRef.current) return
    lastPartialSigRef.current = sig

    const payload = JSON.stringify({
      customer_name: name,
      customer_contact1: phone,
      customer_email: email,
      storage_type: fd.storageType === "business" ? "business" : "household",
    })

    // sendBeacon survives page unload; fall back to keepalive fetch.
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" })
        navigator.sendBeacon("/api/save-partial-lead", blob)
        return
      }
    } catch {
      /* fall through to fetch */
    }
    fetch("/api/save-partial-lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {})
  }, [])

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") sendPartialLead()
    }
    // pagehide is the most reliable unload signal on mobile/Safari.
    const onPageHide = () => sendPartialLead()
    document.addEventListener("visibilitychange", onHide)
    window.addEventListener("pagehide", onPageHide)
    return () => {
      document.removeEventListener("visibilitychange", onHide)
      window.removeEventListener("pagehide", onPageHide)
    }
  }, [sendPartialLead])
  
  const { setNavigationGuard, setFormData: setGuardFormData, setCurrentStep: setGuardCurrentStep } = useNavigationGuard()

  const steps = [
    { number: 1, title: "Customer Details", icon: User },
    { number: 2, title: "Select Items", icon: Package },
    { number: 3, title: "View Quote", icon: DollarSign },
  ]

  // Auto-restore saved form data on mount
  useEffect(() => {
    const savedForm = localStorage.getItem('safestorage_quote_data')
    const savedStep = localStorage.getItem('safestorage_quote_step')
    
    if (savedForm && savedStep) {
      try {
        const parsedForm = JSON.parse(savedForm)
        const parsedStep = parseInt(savedStep)
        
        // Only restore if step is 1 or 2 (not 3)
        if (parsedStep < 3) {
          // Show a toast asking if user wants to restore
          toast.info(
            <div>
              <p className="font-semibold mb-1">Welcome back! 👋</p>
              <p className="text-sm mb-2">We found your saved progress from Step {parsedStep}. Continue where you left off?</p>
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    setFormData(parsedForm)
                    setCurrentStep(parsedStep)
                    toast.success("Progress restored!")
                  }}
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                >
                  Yes, restore
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem('safestorage_quote_data')
                    localStorage.removeItem('safestorage_quote_step')
                    toast.dismiss()
                  }}
                  className="px-3 py-1 bg-slate-200 text-slate-700 rounded text-sm hover:bg-slate-300 transition-colors"
                >
                  Start fresh
                </button>
              </div>
            </div>,
            {
              duration: 15000,
              id: 'restore-progress'
            }
          )
        } else {
          // Clear data if step 3 was saved (shouldn't happen but just in case)
          localStorage.removeItem('safestorage_quote_data')
          localStorage.removeItem('safestorage_quote_step')
        }
      } catch (error) {
        console.error('Error parsing saved form data:', error)
        // Clear corrupted data
        localStorage.removeItem('safestorage_quote_data')
        localStorage.removeItem('safestorage_quote_step')
      }
    }
  }, [])

  // Fetch items from API
  useEffect(() => {
    const fetchItems = async () => {
      setIsLoadingItems(true)
      try {
        const response = await fetch('https://safestorage.in/back/app/dubai_items_list')
        const data: ApiResponse = await response.json()
        if (data.status && data.data) {
          setApiItems(data.data)
          setFilteredItems(data.data)
        }
      } catch (error) {
        console.error('Error fetching items:', error)
        toast.error("Failed to load items. Please try again.")
      } finally {
        setIsLoadingItems(false)
      }
    }

    fetchItems()
  }, [])

  // Filter items based on search and category
  useEffect(() => {
    let filtered = apiItems

    // If search term exists, search across ALL items regardless of category
    if (searchTerm) {
      filtered = apiItems.filter(item =>
        item.storage_item_name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      // When searching, automatically switch to "all" category to show all results
      if (selectedCategory !== 'all') {
        setSelectedCategory('all')
      }
    } else {
      // Only filter by category when there's no search term
      if (selectedCategory !== 'all') {
        filtered = filtered.filter(item => getCategoryForItem(item.storage_item_name) === selectedCategory)
      }
    }

    setFilteredItems(filtered)
  }, [searchTerm, apiItems, selectedCategory])

  const calculatePrice = () => {
    let basePrice = 0
    
    formData.selectedItems.forEach((selectedItem) => {
      basePrice += selectedItem.price * selectedItem.quantity
    })

    const multiplier = formData.storageType === "long-term" ? 0.85 : 
                      formData.storageType === "business" ? 1.2 : 1

    const finalPrice = Math.round(basePrice * multiplier)
    const monthlyPrice = Math.round(finalPrice / 30)
    const savings = formData.storageType === "long-term" ? Math.round(basePrice * 0.15) : 0

    return { finalPrice, monthlyPrice, basePrice, savings }
  }

  const handleNext = async () => {
    if (currentStep === 1 && !validateStep1()) {
      return
    }
    if (currentStep === 2 && !validateStep2()) {
      return
    }

    // If moving from Step 2 to Step 3, save all data to database first
    if (currentStep === 2) {
      console.log('🚀 Moving from Step 2 to Step 3 - Saving data to database...')
      setIsSubmitting(true)
      
      try {
        // Calculate totals for both storage options
        const totalPoints = calculateTotalPoints(formData.selectedItems)
        const totalPallets = calculatePallets(totalPoints)
        const totalsqft = calculateSquareFeet(totalPallets)
        const closedPrice = calculateClosedSpacePricing(formData.selectedItems).totalCost
        const sharedPrice = calculateSharedSpacePricing(formData.selectedItems).totalCost
        // One-time door-to-door transport, priced off the same pallet count.
        const transport = calculateTransportPrice(totalPallets)
        const outOfRange =
          formData.distanceKm !== null && formData.distanceKm > SERVICE_RADIUS_KM

        // Step 1: Insert/Check Customer
        console.log('💾 Step 1: Inserting customer...')
        const customerResponse = await fetch("https://safestorage.in/back/app/insert_customer_dubai", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            customer_name: formData.fullName,
            customer_email: formData.email,
            customer_contact1: formData.phone,
            pickup_address: formData.address,
            customer_local_city: formData.emirate,
            // gclid / UTM / Ads account captured on landing (lib/ad-attribution.ts)
            ...getAdAttribution(),
            // first touch (landing page / source / referrer) + the page this form was submitted from
            ...getFirstTouch(),
          }),
        })

        const customerResult = await customerResponse.json()
        console.log('✅ Customer API Response:', customerResult)

        if (!customerResult.status) {
          throw new Error(customerResult.message || "Failed to save customer data")
        }

        let customerId = customerResult.data.customer_id || customerResult.data.id

        if (!customerId) {
          console.log('Using timestamp ID as fallback')
          customerId = Date.now()
        }

        console.log('👤 Using customer ID:', customerId)
        const finalCustomerId = customerId

        // Step 2: Insert Quotation with both pricing options
        console.log('💾 Step 2: Inserting quotation with dual pricing...')
        
        const quotationResponse = await fetch("https://safestorage.in/back/app/insert_quotation_dubai", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            customer_id: finalCustomerId.toString(),
            closed_storage_price: closedPrice.toString(), // storage_price field = closed price
            shared_storage_price: sharedPrice.toString(), // shared_storage_price field = shared price
            selected_storage_type: '', // Will be set later when user selects
            lift: formData.liftAvailable,
            floor: formData.floor,
            bedrooms: formData.bedrooms,
            total_sqft: totalsqft.toString(),
            total_points: totalPoints.toString(),
            total_pallets: totalPallets.toString(),
            // Out of area: the tier price does not apply, so send 0 and flag it
            // for the team to price by hand.
            transport_price: outOfRange ? '0' : transport.totalAed.toString(),
            transport_custom_quote: outOfRange ? '1' : '0',
            transport_base_price: transport.baseAed.toString(),
            transport_surcharge: transport.surchargeAed.toString(),
            pickup_distance_km:
              formData.distanceKm !== null ? formData.distanceKm.toFixed(1) : '',
            pickup_lat: formData.pickupLat !== null ? formData.pickupLat.toString() : '',
            pickup_lng: formData.pickupLng !== null ? formData.pickupLng.toString() : '',
          }),
        })

        // Debug the raw response first
        const quotationText = await quotationResponse.text()
        console.log('🔍 Raw Quotation Response:', quotationText)
        console.log('🔍 Response Status:', quotationResponse.status)
        console.log('🔍 Response Headers:', Object.fromEntries(quotationResponse.headers.entries()))
        
        let quotationResult
        try {
          quotationResult = JSON.parse(quotationText)
          console.log('✅ Parsed Quotation API Response:', quotationResult)
        } catch (parseError) {
          console.error('❌ JSON Parse Error:', parseError)
          console.error('❌ Raw response that failed to parse:', quotationText)
          throw new Error(`Invalid JSON response from quotation API: ${quotationText.substring(0, 200)}...`)
        }

        if (!quotationResult.status) {
          throw new Error(quotationResult.message || "Failed to save quotation data")
        }

        const quotationId = quotationResult.data.quotation_id
        console.log('📋 Quotation ID:', quotationId)

        // Step 3: Insert Selected Items
        console.log('💾 Step 3: Inserting items...')
        const itemsResponse = await fetch("https://safestorage.in/back/app/insert_quotation_items_dubai", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            quotation_id: quotationId.toString(),
            customer_id: finalCustomerId.toString(),
            selected_items: JSON.stringify(formData.selectedItems.map(item => ({
              name: item.name,
              quantity: item.quantity,
              price: item.price,
              storagePoints: item.storagePoints
            }))),
          }),
        })

        const itemsResult = await itemsResponse.json()
        console.log('✅ Items API Response:', itemsResult)

        if (!itemsResult.status) {
          throw new Error(itemsResult.message || "Failed to save items data")
        }

        // Quotation email. Fire-and-forget: the customer's quote must not depend
        // on an email provider being reachable.
        fetch('/api/emails/quotation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'website',
            email: formData.email,
            fullName: formData.fullName,
            quotationId,
            items: formData.selectedItems.map((i) => ({
              name: i.name,
              quantity: i.quantity,
              price: i.price,
              storagePoints: i.storagePoints,
            })),
            totalSqft: totalsqft,
            totalPallets,
            monthlyStorageAed: sharedPrice,
            pickupAddress: formData.address,
            distanceKm: formData.distanceKm,
          }),
        }).catch((e) => console.error('[quotation-email] failed:', e))

        captureQuotation({
          stage: 'step2',
          php_customer_id: finalCustomerId,
          php_quotation_id: quotationId,
          customer_name: formData.fullName,
          customer_email: formData.email,
          customer_phone: formData.phone,
          pickup_address: formData.address,
          emirate: formData.emirate,
          floor: formData.floor,
          lift_available: formData.liftAvailable,
          bedrooms: formData.bedrooms,
          storage_type: formData.storageType,
          total_points: totalPoints,
          total_pallets: totalPallets,
          total_sqft: totalsqft,
          shared_storage_price: sharedPrice,
          closed_storage_price: closedPrice,
          delivery_mode: deliveryMode,
          transport_price: outOfRange ? 0 : transport.totalAed,
          transport_base_price: transport.baseAed,
          transport_surcharge: transport.surchargeAed,
          // What we actually collect: the whole transport charge, or the self-drop token.
          token_amount: deliveryMode === 'self_drop' ? SELF_DROP_TOKEN_AED : transport.totalAed,
          transport_custom_quote: outOfRange,
          pickup_distance_km: formData.distanceKm,
          pickup_lat: formData.pickupLat,
          pickup_lng: formData.pickupLng,
          selected_items: formData.selectedItems,
        })

        // Save IDs to state for later use
        setFormData(prev => ({
          ...prev,
          customerId: finalCustomerId,
          quotationId: quotationId,
          totalPoints,
          totalPallets,
          totalsqft,
          closedPrice,
          sharedPrice,
          transportPrice: transport.totalAed
        }))

        console.log('🎉 All data saved successfully!')

        // Request Quote conversion for Google Tag Manager. Fired ONLY here, once the
        // customer, quotation and items are all saved, and carries the quotation ID
        // (also usable as the conversion transaction_id for de-duplication). It used to
        // be a GTM click trigger on the Continue button, which fired on the click itself -
        // even with no items selected and nothing saved.
        try {
          const w = window as unknown as { dataLayer?: unknown[] }
          ;(w.dataLayer = w.dataLayer || []).push({
            event: 'request_quote',
            quotation_id: String(quotationId),
            customer_id: String(finalCustomerId),
            items_selected: formData.selectedItems.length,
            // Enhanced-conversion data: the GTM Request quote tag sends these as
            // user-provided data, which Google hashes and matches to the ad click,
            // so later Qualified lead / Paid Booking rows match on email or phone
            // even without a click ID.
            user_email: (formData.email || '').trim().toLowerCase(),
            user_phone: toE164(formData.phone),
          })
        } catch {}

        toast.success('Quote data saved successfully!')
        
      } catch (error) {
        console.error('❌ Error saving data:', error)
        toast.error(error.message || "Failed to save data. Please try again.")
        setIsSubmitting(false)
        return // Don't proceed to next step if save fails
      } finally {
        setIsSubmitting(false)
      }
    }

    setCurrentStep(currentStep + 1)
    // Scroll to top when moving to next step
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Auto-save form data to localStorage (steps 1 and 2 only)
  useEffect(() => {
    if (currentStep < 3) {
      // Only save if there's meaningful data
      const hasData = formData.fullName || formData.email || formData.phone || formData.address || formData.selectedItems.length > 0
      
      if (hasData) {
        // Add a small delay to avoid excessive saves during rapid typing
        const timeoutId = setTimeout(() => {
          localStorage.setItem('safestorage_quote_data', JSON.stringify(formData))
          localStorage.setItem('safestorage_quote_step', currentStep.toString())
          console.log('Auto-saved form data for step:', currentStep)
        }, 500) // 500ms delay
        
        return () => clearTimeout(timeoutId)
      }
    }
  }, [formData, currentStep])

  // Track form interactions and update navigation guard
  useEffect(() => {
    const hasChanges = (formData.fullName || formData.email || formData.phone || formData.selectedItems.length > 0) && currentStep < 3
    setNavigationGuard(hasChanges)
    setGuardFormData(formData)
    setGuardCurrentStep(currentStep)
  }, [formData, currentStep, setNavigationGuard, setGuardFormData, setGuardCurrentStep])


  // Scroll to top when the step changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentStep])

  // Resume from a quotation-email link: ?id=<quotation>&code=<signed>.
  // Restores the saved quote and drops the customer straight on the pricing
  // step, so the email's "Choose a pickup date" button books rather than
  // dumping them on an empty form.
  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const id = params.get('id')
    const code = params.get('code')
    if (!id || !code) return

    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch(`/api/quote/resume?id=${encodeURIComponent(id)}&code=${encodeURIComponent(code)}`)
        const data = await res.json()
        if (cancelled || !data?.status || !data.quote) {
          if (!cancelled) toast.error('That quote link is no longer valid. Please start a new quote.')
          return
        }
        const q = data.quote

        // Reprice from the restored items rather than carrying the saved
        // figures through. Every card on the pricing step recalculates from
        // the items anyway, so the stored totals would only be shadow values
        // that disagree with what the customer sees — and the booking step
        // needs all of them, so a null from an older capture row would break
        // it. Saved figures are the fallback if the items ever come back empty.
        const items = Array.isArray(q.items) && q.items.length ? q.items : []
        const points = calculateTotalPoints(items)
        const pallets = calculatePallets(points)

        setFormData((prev) => ({
          ...prev,
          fullName: q.fullName ?? prev.fullName,
          email: q.email ?? prev.email,
          phone: q.phone ?? prev.phone,
          address: q.address ?? prev.address,
          emirate: q.emirate ?? prev.emirate,
          floor: q.floor ?? prev.floor,
          liftAvailable: q.liftAvailable ?? prev.liftAvailable,
          bedrooms: q.bedrooms ?? prev.bedrooms,
          storageType: (q.storageType as FormData['storageType']) ?? prev.storageType,
          selectedItems: items.length ? items : prev.selectedItems,
          customerId: q.customerId ? Number(q.customerId) : prev.customerId,
          quotationId: q.quotationId ? Number(q.quotationId) : prev.quotationId,
          totalPoints: pallets > 0 ? points : (q.totalPoints ?? prev.totalPoints),
          totalPallets: pallets > 0 ? pallets : (q.totalPallets ?? prev.totalPallets),
          totalsqft:
            pallets > 0 ? calculateSquareFeet(pallets) : (q.totalSqft ?? prev.totalsqft),
          sharedPrice:
            pallets > 0
              ? calculateSharedSpacePricing(items).totalCost
              : (q.sharedPrice ?? prev.sharedPrice),
          closedPrice:
            pallets > 0
              ? calculateClosedSpacePricing(items).totalCost
              : (q.closedPrice ?? prev.closedPrice),
          transportPrice:
            pallets > 0
              ? calculateTransportPrice(pallets).totalAed
              : (q.transportPrice ?? prev.transportPrice),
          distanceKm: q.distanceKm ?? prev.distanceKm,
          pickupLat: q.pickupLat ?? prev.pickupLat,
          pickupLng: q.pickupLng ?? prev.pickupLng,
        }))

        // A warehouse-arrival quote opens on Self Drop.
        if (q.deliveryMode === 'self_drop') setDeliveryMode('self_drop')

        setResumedQuote({
          name: (q.fullName || '').split(/\s+/)[0] || '',
          booked: Boolean(q.alreadyBooked),
        })
        // Straight to pricing — they already gave us everything else.
        setCurrentStep(3)
      } catch (e) {
        console.error('[resume] failed to load quote:', e)
      }
    })()

    return () => { cancelled = true }
  }, [])

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1)
    // Scroll to top when moving to previous step
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const validateStep1 = () => {
    if (!formData.fullName || !formData.email || !formData.phone || !formData.address || !formData.emirate || !formData.floor || !formData.liftAvailable || !formData.bedrooms) {
      toast.error("Please fill in all required fields")
      return false
    }
    if (!formData.email.includes("@")) {
      toast.error("Please enter a valid email address")
      return false
    }
    const phoneError = validatePhone(formData.phone)
    if (phoneError) {
      toast.error(phoneError)
      return false
    }
    // Out-of-area pickups are not blocked. They cannot be auto-priced, so the
    // transport card offers a custom quote and the lead is flagged for the team.
    return true
  }

  const validateStep2 = () => {
    if (formData.selectedItems.length === 0) {
      toast.error("Please select at least one item")
      return false
    }
    return true
  }

  const handleStorageSelection = (storageOption: "closed" | "shared") => {
    console.log('DEBUG: Storage option selected:', storageOption)
    setSelectedStorageOption(storageOption)
    setShowPickupDateModal(true)
  }

  const handleSubmitWithDate = async () => {
    console.log('🚀 handleSubmitWithDate called!')
    console.log('📋 Form Data:', formData)
    console.log('📅 Selected Pickup Date:', selectedPickupDate)
    console.log('🏪 Selected Storage Option:', selectedStorageOption)
    
    if (!selectedPickupDate) {
      console.error('❌ No pickup date selected')
      toast.error("Please select a pickup date")
      return
    }

    if (!selectedStorageOption) {
      console.error('❌ No storage option selected')
      toast.error("Please select a storage option")
      return
    }

    if (!formData.quotationId) {
      console.error('❌ No quotation ID found - data was not saved in step 2')
      toast.error("Quote data not found. Please go back and try again.")
      return
    }

    // The order is placed from these params after payment, and the backend
    // rejects one without a customer. Stop before Stripe rather than take the
    // money and fail to book — a resumed quote whose capture rows never
    // carried a customer id lands here.
    if (!formData.customerId) {
      console.error('❌ No customer ID on this quote — cannot finalize the booking')
      toast.error("We couldn't link this quote to your account. Please call us and we'll book it for you.")
      return
    }

    console.log('✅ All validation passed. Updating final quote price...')
    setIsSubmitting(true)
    
    try {
      // Get the final price based on selected storage option
      const finalPrice = selectedStorageOption === 'closed'
        ? formData.closedPrice
        : formData.sharedPrice

      const finalOutOfRange =
        formData.distanceKm !== null && formData.distanceKm > SERVICE_RADIUS_KM

      console.log('💰 Final price for', selectedStorageOption, 'storage:', finalPrice)
      
      // Params that finalize the quotation into an order. They are NOT sent
      // yet: an order must not exist until payment succeeds, so they are
      // handed to /api/checkout and replayed by the webhook once Stripe
      // confirms. If payments are switched off, they are posted inline below.
      const finalizeParams: Record<string, string> = {
          customer_id: String(formData.customerId),
          quotation_id: String(formData.quotationId),
          storage_price: String(finalPrice ?? ''),
          closed_storage_price: String(formData.closedPrice ?? ''),
          shared_storage_price: String(formData.sharedPrice ?? ''),
          selected_storage_type: selectedStorageOption,
          lift: formData.liftAvailable,
          floor: formData.floor,
          bedrooms: formData.bedrooms,
          total_sqft: String(formData.totalsqft ?? ''),
          total_points: String(formData.totalPoints ?? ''),
          total_pallets: String(formData.totalPallets ?? ''),
          // Warehouse arrival means no pickup, so no transport is charged —
          // only the booking token, which is later set against the bill.
          transport_price:
            deliveryMode === 'self_drop' || finalOutOfRange
              ? '0'
              : (formData.transportPrice ?? 0).toString(),
          transport_custom_quote:
            deliveryMode === 'transport' && finalOutOfRange ? '1' : '0',
          delivery_mode: deliveryMode,
          token_amount: (deliveryMode === 'self_drop'
            ? SELF_DROP_TOKEN_AED
            : (formData.transportPrice ?? 0)
          ).toString(),
          pickup_distance_km:
            formData.distanceKm !== null ? formData.distanceKm.toFixed(1) : '',
      }

      captureQuotation({
        stage: 'confirm_intent',
        php_customer_id: formData.customerId,
        php_quotation_id: formData.quotationId,
        customer_name: formData.fullName,
        customer_email: formData.email,
        customer_phone: formData.phone,
        pickup_address: formData.address,
        emirate: formData.emirate,
        floor: formData.floor,
        lift_available: formData.liftAvailable,
        bedrooms: formData.bedrooms,
        storage_type: formData.storageType,
        selected_storage_type: selectedStorageOption,
        total_points: formData.totalPoints,
        total_pallets: formData.totalPallets,
        total_sqft: formData.totalsqft,
        shared_storage_price: formData.sharedPrice,
        closed_storage_price: formData.closedPrice,
        storage_price: finalPrice,
        delivery_mode: deliveryMode,
        transport_price:
          deliveryMode === 'self_drop' || finalOutOfRange ? 0 : formData.transportPrice,
        token_amount:
          deliveryMode === 'self_drop'
            ? SELF_DROP_TOKEN_AED
            : (formData.transportPrice ?? 0),
        transport_custom_quote: deliveryMode === 'transport' && finalOutOfRange,
        pickup_distance_km: formData.distanceKm,
        pickup_lat: formData.pickupLat,
        pickup_lng: formData.pickupLng,
        selected_items: {
          items: formData.selectedItems,
          pickup_date: selectedPickupDate,
        },
      })
      
      // Hand off to Stripe. The order is only confirmed by the signed webhook
      // once payment actually succeeds, so an abandoned checkout books nothing.
      const pallets = calculatePallets(calculateTotalPoints(formData.selectedItems))
      try {
        const checkoutRes = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            pallets,
            deliveryMode,
            distanceKm: formData.distanceKm,
            quotationId: formData.quotationId,
            customerId: formData.customerId,
            customerName: formData.fullName,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            pickupDate: selectedPickupDate,
            pickupAddress: formData.address,
            emirate: formData.emirate,
            storagePrice: finalPrice,
            sourcePage: typeof window !== 'undefined' ? window.location.pathname : null,
            referrer: typeof document !== 'undefined' ? document.referrer : null,
            finalizeParams,
          }),
        })
        const checkout = await checkoutRes.json()

        if (checkout?.status && checkout.url) {
          window.location.href = checkout.url
          return
        }

        // Nothing to collect (out of area) or payments not switched on yet —
        // fall through to the existing confirmation rather than dead-ending.
        if (checkout?.reason === 'stripe_not_configured') {
          // Payments disabled — finalize immediately, as before Stripe existed.
          await fetch('https://safestorage.in/back/app/insert_quotation_dubai', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(finalizeParams),
          }).catch((e) => console.error('[finalize] failed:', e))
        } else if (checkout?.reason === 'custom_quote_required') {
          toast.success('Request received — our team will contact you with a transport quote.')
        } else if (checkout?.reason && checkout.reason !== 'stripe_not_configured') {
          console.error('[checkout] could not start payment:', checkout.reason)
          toast.error('Could not start payment. Our team will contact you shortly.')
        }
      } catch (e) {
        console.error('[checkout] request failed:', e)
      }

      // Save complete form data to localStorage
      const completeFormData = {
        ...formData,
        pickupDate: selectedPickupDate,
        storageOption: selectedStorageOption,
        finalPrice,
        submissionTimestamp: new Date().toISOString()
      }
      localStorage.setItem('safestorage_complete_quote', JSON.stringify(completeFormData))
      
      // Clear form data from localStorage
      localStorage.removeItem('safestorage_quote_data')
      localStorage.removeItem('safestorage_quote_step')
      console.log('🧹 Cleared form data from localStorage')
      
      // Trigger confetti effect
      // canvas-confetti is only needed here, so it is fetched on demand instead of shipping in the first load
      import("canvas-confetti")
        .then(({ default: confetti }) =>
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#D4AF37', '#0A2463', '#FFFFFF']
          })
        )
        .catch(() => {})
      
      toast.success(`Quote #${formData.quotationId} confirmed! Thank you for choosing SafeStorage Dubai.`)
      
      // Redirect to thank-you page after 20-25 seconds (randomly between 20-25)
      const redirectDelay = 20000 + Math.random() * 5000 // 20-25 seconds
      console.log(`🔄 Will redirect to thank-you page in ${redirectDelay/1000} seconds`)
      
      setTimeout(() => {
        console.log('🔄 Redirecting to step3...')
        window.location.href = 'https://safestorage.ae/get-quote/step3'
      }, redirectDelay)

    } catch (error) {
      console.error('❌ Error updating quote:', error)
      toast.error("Failed to finalize quote. Please try again.")
    } finally {
      setIsSubmitting(false)
      setShowPickupDateModal(false)
    }
  }

  const toggleItemSelection = (item: ApiItem) => {
    const existingItem = formData.selectedItems.find(si => si.name === item.storage_item_name)
    
    if (existingItem) {
      setFormData({
        ...formData,
        selectedItems: formData.selectedItems.filter(si => si.name !== item.storage_item_name)
      })
    } else {
      const newItem: SelectedItem = {
        name: item.storage_item_name,
        quantity: 1,
        price: parseInt(item.aed_item_points),
        storagePoints: parseInt(item.storage_item_point || '0') // Add storage points
      }
      setFormData({
        ...formData,
        selectedItems: [...formData.selectedItems, newItem]
      })
    }
  }

  const updateItemQuantity = (itemName: string, delta: number) => {
    const newItems = [...formData.selectedItems]
    const itemIndex = newItems.findIndex(si => si.name === itemName)
    
    if (itemIndex !== -1) {
      newItems[itemIndex].quantity = Math.max(1, newItems[itemIndex].quantity + delta)
      setFormData({ ...formData, selectedItems: newItems })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
          <div className="text-center">
            {/* h2, not h1 — app/get-quote/page.tsx already emits the page's single h1. */}
            {/* initial={false}: these were server-rendered at opacity 0 and only revealed after
                hydration, which made this text the page's LCP (3.8 s on mobile). Visible from
                the first paint now; step changes below still animate. */}
            <m.h2
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2"
            >
              Get Storage Quote
            </m.h2>
            <m.p
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base text-slate-600"
            >
              Quick estimate in 3 easy steps
            </m.p>
          </div>
          
          {/* Modern Step Indicator - Mobile Optimized */}
          <div className="flex items-center justify-center mt-6 mb-4 px-4">
            <div className="flex items-center justify-between w-full max-w-2xl">
              {steps.map((step, index) => {
                const isCompleted = step.number < currentStep || (step.number === 3 && currentStep === 3)
                const isCurrent = step.number === currentStep && step.number !== 3

                return (
                  <div key={step.number} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div className={`relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all ${
                        isCompleted ? "bg-emerald-500 text-white" :
                        isCurrent ? "bg-blue-600 text-white" :
                        "bg-slate-200 text-slate-500"
                      }`}>
                        {isCompleted ? "✓" : step.number}
                        {isCurrent && (
                          <div className="absolute -inset-1 bg-blue-600 rounded-full opacity-30 animate-pulse"></div>
                        )}
                      </div>
                      <div className="mt-2 text-center">
                        <div className={`text-xs sm:text-sm font-medium ${
                          isCompleted ? "text-emerald-600" :
                          isCurrent ? "text-blue-600" : "text-slate-500"
                        }`}>
                          <span className="hidden sm:inline">{step.title}</span>
                          <span className="sm:hidden">Step {step.number}</span>
                        </div>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`h-px flex-1 mx-2 sm:mx-4 ${isCompleted || (step.number === 2 && currentStep === 3) ? "bg-emerald-500" : "bg-slate-300"}`}></div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {/* Step 1: Customer Details */}
            {currentStep === 1 && (
              <m.div
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4 sm:p-6 md:p-8"
              >
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Contact Information</h2>
                  <p className="text-sm sm:text-base text-slate-600">We'll need these details to process your storage request</p>
                </div>

                <div className="space-y-6">
                  {/* Personal Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-slate-700">Full Name *</Label>
                      <Input
                        aria-label="Full name"
                        placeholder="Full name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="h-12 border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-sm font-semibold text-slate-700">Phone Number *</Label>
                      <Input
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={20}
                        aria-label="Phone number"
                        placeholder="Phone number"
                        value={formData.phone}
                        // Strip letters as they are typed — a bare type="tel" let a
                        // visitor save their name here (see lib/phone.ts).
                        onChange={(e) => setFormData({ ...formData, phone: sanitizePhoneInput(e.target.value) })}
                        className="h-12 border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-slate-700">Email Address *</Label>
                    <Input
                      type="email"
                      aria-label="Email address"
                        placeholder="Email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12 border-2 border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg"
                    />
                  </div>

                  {showPickupFields && (
                  <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  {/* Address Section */}
                  <div className="bg-slate-50 rounded-xl p-6">
                    <h3 className="font-semibold text-slate-800 mb-4">Pickup Location</h3>
                    <div className="space-y-4">
                      <WorkingPlacesAutocomplete
                        label="Complete Address *"
                        placeholder="Address"
                        value={formData.address}
                        onChange={(value) => {
                          // Auto-detect the emirate from the Google-selected address
                          // (e.g. "…, Sharjah, UAE" → sharjah). Longest name wins so
                          // "Umm Al Quwain" is matched before shorter substrings.
                          const lower = value.toLowerCase()
                          const matched = apiEmirates
                            .filter((em) => lower.includes(em.city_name.toLowerCase()))
                            .sort((a, b) => b.city_name.length - a.city_name.length)[0]
                          // Functional update: onPlaceSelect fires in the same tick
                          // when a suggestion is picked, and would otherwise clobber
                          // whichever of the two handlers wrote last.
                          setFormData((prev) => ({
                            ...prev,
                            address: value,
                            emirate: matched ? matched.city_slug : prev.emirate,
                          }))
                        }}
                        onPlaceSelect={(place) => {
                          // Only a picked suggestion carries coordinates. Typing by
                          // hand leaves them null, which reads as "distance unknown"
                          // rather than "in range". distanceKm itself is derived
                          // from these coords plus the emirate — see the effect above.
                          setFormData((prev) => ({
                            ...prev,
                            pickupLat: place.lat,
                            pickupLng: place.lng,
                          }))
                        }}
                      />
                      {/* Distance is recorded silently. An out-of-area address is
                          not called out here — it surfaces as a custom-quote note
                          on the transport card instead. */}

                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-slate-700">Emirate *</Label>
                        <Select
                          value={formData.emirate}
                          onValueChange={(value) => setFormData({ ...formData, emirate: value })}
                        >
                          <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-blue-500 rounded-lg">
                            <SelectValue placeholder="Select emirate" />
                          </SelectTrigger>
                          <SelectContent>
                            {apiEmirates.map((em) => (
                              <SelectItem key={em.city_slug} value={em.city_slug}>{em.city_name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-slate-700">Floor Level *</Label>
                          <Select 
                            value={formData.floor} 
                            onValueChange={(value) => setFormData({ ...formData, floor: value })}
                          >
                            <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-blue-500 rounded-lg">
                              <SelectValue placeholder="Select floor" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="basement">Basement</SelectItem>
                              <SelectItem value="ground">Ground Floor</SelectItem>
                              <SelectItem value="1">1st Floor</SelectItem>
                              <SelectItem value="2">2nd Floor</SelectItem>
                              <SelectItem value="3">3rd Floor</SelectItem>
                              <SelectItem value="4">4th Floor</SelectItem>
                              <SelectItem value="5">5th Floor</SelectItem>
                              <SelectItem value=">10">10+ Floors</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="text-sm font-semibold text-slate-700">Elevator Available? *</Label>
                          <Select
                            value={formData.liftAvailable}
                            onValueChange={(value) => setFormData({ ...formData, liftAvailable: value })}
                          >
                            <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-blue-500 rounded-lg">
                              <SelectValue placeholder="Select option" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="yes">Yes, elevator available</SelectItem>
                              <SelectItem value="no">No, stairs only</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-slate-700">Home Type *</Label>
                        <Select
                          value={formData.bedrooms}
                          onValueChange={(value) => setFormData({ ...formData, bedrooms: value })}
                        >
                          <SelectTrigger className="h-12 border-2 border-slate-200 focus:border-blue-500 rounded-lg">
                            <SelectValue placeholder="Select home type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Studio">Studio</SelectItem>
                            <SelectItem value="1 BHK">1 BHK</SelectItem>
                            <SelectItem value="2 BHK">2 BHK</SelectItem>
                            <SelectItem value="3 BHK">3 BHK</SelectItem>
                            <SelectItem value="4 BHK">4 BHK</SelectItem>
                            <SelectItem value="5 BHK+">5 BHK+</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  </m.div>
                  )}

                </div>
              </m.div>
            )}

            {/* Step 2: Modern Item Selection with Fixed Height Scroll */}
            {currentStep === 2 && (
              <m.div
                key="step2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-4 sm:p-6 md:p-8 relative"
              >
                <div className="mb-4 sm:mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-2">Select Your Items</h2>
                  <p className="text-sm sm:text-base text-slate-600">Choose the items you want to store. You can adjust quantities after selection.</p>
                </div>

                {/* Search and Filter Bar */}
                <div className="flex flex-col gap-3 sm:gap-4 mb-4 sm:mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 sm:w-5 sm:h-5" />
                    <Input
                      type="text"
                      placeholder="Search for items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 sm:pl-10 pr-10 h-10 sm:h-11 text-sm sm:text-base border-2 border-slate-200 focus:border-blue-500 rounded-lg"
                    />
                    {searchTerm && (
                      <button
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-4 h-4 sm:w-5 sm:h-5" />
                      </button>
                    )}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-50 text-blue-700 rounded-lg text-sm sm:text-base">
                      <Package className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="font-semibold">{formData.selectedItems.length} selected</span>
                    </div>
                  </div>
                </div>

                {/* Search Active Alert */}
                {searchTerm && (
                  <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-amber-600" />
                      <span className="text-sm text-amber-800">
                        Searching all categories for "<span className="font-semibold">{searchTerm}</span>"
                      </span>
                    </div>
                    <button
                      onClick={() => setSearchTerm("")}
                      className="text-sm text-amber-600 hover:text-amber-700 font-medium flex items-center gap-1"
                    >
                      <X className="w-4 h-4" />
                      Clear search
                    </button>
                  </div>
                )}

                {/* Category Tabs */}
                <div className="relative">
                  {searchTerm && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                      <div className="bg-white px-4 py-2 rounded-lg shadow-lg border-2 border-amber-400">
                        <span className="text-sm font-medium text-amber-600">Clear search to filter by category</span>
                      </div>
                    </div>
                  )}
                  <div className={`flex gap-2 overflow-x-auto pb-3 mb-4 sm:mb-6 scrollbar-hide ${searchTerm ? 'opacity-30 pointer-events-none' : ''}`}>
                  {categories.map((category) => {
                    const Icon = category.icon
                    const colors = getCategoryColors(category.color)
                    const itemCount = category.id === 'all'
                      ? apiItems.length
                      : apiItems.filter(item => getCategoryForItem(item.storage_item_name) === category.id).length

                    return (
                      <button
                        key={category.id}
                        onClick={() => {
                          if (!searchTerm) {
                            setSelectedCategory(category.id)
                          }
                        }}
                        disabled={!!searchTerm}
                        className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg border-2 transition-all whitespace-nowrap text-sm sm:text-base ${
                          selectedCategory === category.id
                            ? `${colors.selected} ${colors.text} ${colors.border} font-semibold shadow-sm`
                            : `bg-white ${colors.border} ${colors.text} ${colors.hover}`
                        } ${searchTerm ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                        <span className="text-xs sm:text-sm">{category.name}</span>
                        <span className={`px-1.5 sm:px-2 py-0.5 text-xs rounded-full font-medium ${
                          selectedCategory === category.id
                            ? `${colors.bg} ${colors.text}`
                            : "bg-slate-100 text-slate-600"
                        }`}>
                          {itemCount}
                        </span>
                      </button>
                    )
                  })}
                  </div>
                </div>

                {/* Items Grid with Fixed Height Scroll */}
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                  {/* Main Items Area */}
                  <div className="flex-1">
                    <div className="bg-slate-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
                      {isLoadingItems ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                          {[...Array(8)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                              <div className="bg-white rounded-lg p-3 sm:p-4 border border-slate-200">
                                <div className="w-full h-12 bg-slate-200 rounded mb-3"></div>
                                <div className="h-4 bg-slate-200 rounded mb-2"></div>
                                <div className="h-6 bg-slate-200 rounded"></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ScrollArea className="h-[400px] sm:h-[500px] pr-2 sm:pr-4">
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
                            {filteredItems.map((item) => {
                              const ItemIcon = getItemIcon(item.storage_item_name)
                              const selectedItem = formData.selectedItems.find(si => si.name === item.storage_item_name)
                              const isSelected = !!selectedItem
                              const categoryId = getCategoryForItem(item.storage_item_name)
                              const category = categories.find(c => c.id === categoryId)
                              const colors = getCategoryColors(category?.color || "blue", isSelected)
                              
                              return (
                                <m.div
                                  key={item.storage_item_name}
                                  layout
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.95 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                                  onClick={() => toggleItemSelection(item)}
                                  className={`relative rounded-lg p-3 sm:p-4 cursor-pointer border-2 transition-all duration-150 ${
                                    isSelected
                                      ? `${colors.selectedBg} ${colors.selectedBorder} shadow-lg ring-2 ring-offset-2 ring-opacity-50`
                                      : `bg-white border-slate-200 ${colors.hover} hover:shadow-md`
                                  }`}
                                >
                                  {/* Selection Indicator - Instant feedback */}
                                  <div className="absolute top-2 right-2 transition-transform duration-100">
                                    {isSelected ? (
                                      <m.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ duration: 0.15, type: "spring", stiffness: 400 }}
                                      >
                                        <CheckCircle2 className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.text} drop-shadow-sm`} />
                                      </m.div>
                                    ) : (
                                      <Circle className="w-5 h-5 sm:w-6 sm:h-6 text-slate-300 hover:text-slate-400 transition-colors duration-100" />
                                    )}
                                  </div>

                                  {/* Item Icon */}
                                  <div className={`flex justify-center mb-2 sm:mb-3 ${colors.text}`}>
                                    <div className={`p-2 sm:p-3 rounded-lg ${colors.bg}`}>
                                      <ItemIcon className="w-6 h-6 sm:w-7 sm:h-7" />
                                    </div>
                                  </div>

                                  {/* Item Name */}
                                  <div className="text-xs sm:text-sm font-medium text-slate-700 text-center line-clamp-2 min-h-[32px] sm:min-h-[40px]">
                                    {item.storage_item_name}
                                  </div>

                                  {/* Quantity Controls - Fast animation */}
                                  {isSelected && selectedItem && (
                                    <m.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.2, ease: "easeOut" }}
                                      className="flex items-center justify-center gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-slate-200"
                                    >
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          updateItemQuantity(item.storage_item_name, -1)
                                        }}
                                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-200 hover:bg-slate-300 active:bg-slate-400 flex items-center justify-center transition-all duration-100"
                                        disabled={selectedItem.quantity <= 1}
                                      >
                                        <Minus className="w-3 h-3 sm:w-4 sm:h-4 text-slate-600" />
                                      </button>

                                      <span className="w-10 sm:w-12 text-center text-sm sm:text-base font-semibold text-slate-800 transition-all duration-100">
                                        {selectedItem.quantity}
                                      </span>

                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          updateItemQuantity(item.storage_item_name, 1)
                                        }}
                                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${colors.bg} ${colors.text} hover:opacity-80 flex items-center justify-center transition-opacity`}
                                      >
                                        <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                                      </button>
                                    </m.div>
                                  )}
                                </m.div>
                              )
                            })}
                          </div>
                        </ScrollArea>
                      )}
                    </div>

                    {/* Item Count Info */}
                    <div className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-slate-500">
                      Showing {filteredItems.length} items
                      {searchTerm && ` for "${searchTerm}" (searching all categories)`}
                      {!searchTerm && selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
                    </div>
                  </div>

                  {/* Selected Items Sidebar - Desktop */}
                  {formData.selectedItems.length > 0 && (
                    <div className="w-80 hidden lg:block">
                      <div className="bg-white rounded-xl border-2 border-slate-200 p-4 sticky top-4">
                        <h3 className="font-semibold text-slate-800 mb-4">Selected Items</h3>

                        <ScrollArea className="h-[400px] pr-2">
                          <div className="space-y-2">
                            {formData.selectedItems.map((item, index) => {
                              const categoryId = getCategoryForItem(item.name)
                              const category = categories.find(c => c.id === categoryId)
                              const colors = getCategoryColors(category?.color || "blue")

                              return (
                                <div key={index} className="flex items-center gap-2 p-2 bg-slate-50 rounded-lg">
                                  <div className="flex-1 min-w-0">
                                    <div className="text-sm font-medium text-slate-700 truncate">{item.name}</div>
                                    <div className={`text-xs ${colors.text}`}>{category?.name}</div>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => updateItemQuantity(item.name, -1)}
                                      className="w-6 h-6 rounded bg-slate-200 hover:bg-slate-300 flex items-center justify-center"
                                    >
                                      <Minus className="w-3 h-3 text-slate-600" />
                                    </button>
                                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                                    <button
                                      onClick={() => updateItemQuantity(item.name, 1)}
                                      className={`w-6 h-6 rounded ${colors.bg} ${colors.text} hover:opacity-80 flex items-center justify-center`}
                                    >
                                      <Plus className="w-3 h-3" />
                                    </button>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setFormData({
                                        ...formData,
                                        selectedItems: formData.selectedItems.filter((_, i) => i !== index)
                                      })
                                    }}
                                    className="text-red-500 hover:text-red-600"
                                  >
                                    <X className="w-4 h-4" />
                                  </button>
                                </div>
                              )
                            })}
                          </div>
                        </ScrollArea>

                        <div className="mt-4 pt-4 border-t">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm text-slate-600">Total Items:</span>
                            <span className="font-semibold text-slate-800">
                              {formData.selectedItems.reduce((acc, item) => acc + item.quantity, 0)}
                            </span>
                          </div>
                          <Button
                            onClick={() => setFormData({ ...formData, selectedItems: [] })}
                            variant="outline"
                            className="w-full"
                          >
                            Clear All
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Floating Button - Shows selected items count */}
                {formData.selectedItems.length > 0 && (
                  <button
                    onClick={() => setShowMobileItemsModal(true)}
                    className="lg:hidden fixed bottom-20 right-4 z-40 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full shadow-lg px-4 py-3 flex items-center gap-2 hover:shadow-xl transition-all"
                  >
                    <div className="w-6 h-6 bg-white text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">
                      {formData.selectedItems.reduce((acc, item) => acc + item.quantity, 0)}
                    </div>
                    <span className="text-sm font-semibold">View Items</span>
                  </button>
                )}
              </m.div>
            )}

            {/* Step 3: Price Display - Redesigned */}
            {currentStep === 3 && (
              <m.div
                key="step3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="min-h-[400px] sm:min-h-[600px]"
              >
                <div className="p-4 sm:p-6 md:p-8">
                  {/* Header Section */}
                  <div className="text-center mb-8">
                    <m.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", duration: 0.5 }}
                      className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <Check className="w-8 h-8 text-white" />
                    </m.div>
                    <h2 className="text-3xl font-bold text-slate-800 mb-2">Your Storage Quote</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto">
                      Your monthly storage and one-time transport, based on the items you selected
                    </p>
                  </div>


                  {resumedQuote && (
                    <div className={`max-w-3xl mx-auto mb-6 rounded-xl px-5 py-4 border ${
                      resumedQuote.booked
                        ? 'bg-emerald-50 border-emerald-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}>
                      {resumedQuote.booked ? (
                        <p className="text-sm text-emerald-800">
                          <strong>This pickup is already booked.</strong> Nothing more to pay —
                          our team will be in touch before your collection date.
                        </p>
                      ) : (
                        <p className="text-sm text-blue-800">
                          <strong>Welcome back{resumedQuote.name ? `, ${resumedQuote.name}` : ''}.</strong>{' '}
                          We&apos;ve loaded your saved quote. Choose how you&apos;d like your items
                          collected, then pick a pickup date.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Delivery mode toggle — we collect, or the customer drops off */}
                  <div className="flex justify-center mb-6">
                    <div className="inline-flex bg-slate-100 rounded-xl p-1 gap-1">
                      {([
                        { mode: "transport" as DeliveryMode, label: "SafeStorage Transport" },
                        { mode: "self_drop" as DeliveryMode, label: "Self Drop" },
                      ]).map(({ mode, label }) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDeliveryMode(mode)}
                          className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                            deliveryMode === mode
                              ? "bg-white text-slate-800 shadow-sm"
                              : "text-slate-500 hover:text-slate-700"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quote cards — storage plus the chosen delivery method */}
                  {(() => {
                    const pallets = calculatePallets(calculateTotalPoints(formData.selectedItems))
                    const transport = calculateTransportPrice(pallets)
                    const shared = calculateSharedSpacePricing(formData.selectedItems)
                    // Beyond the service radius we cannot price the run from the
                    // tiers, so the card offers a callback instead of a figure.
                    const transportNeedsCustomQuote =
                      formData.distanceKm !== null && formData.distanceKm > SERVICE_RADIUS_KM

                    // Transport is quoted as a RANGE: the real figure is derived
                    // from the pallet count of the items actually received at
                    // check-in, so a firm number here would change later.
                    // Storage is not estimated — that rate is fixed per sqft.
                    const transportRange = transportEstimateRange(transport.totalAed)

                    const storageCard = {
                      key: "storage",
                      title: "Shared Storage",
                      subtitle: "Cost-effective shared space",
                      price: shared.totalCost,
                      period: "per month",
                      note: "",
                      estimate: null as { lowAed: number; highAed: number } | null,
                      customQuote: false,
                      Icon: Users,
                      accent: "emerald" as const,
                      features: [
                        "Shared Warehouse",
                        "Scheduled Access",
                        "Secure Indoor Storage",
                        "Professional Care",
                      ],
                    }

                    const transportCard = {
                      key: "transport",
                      title: "Door-to-Door Transport",
                      subtitle: "Collection from your address",
                      // price stays the exact tier figure: it is what the cards
                      // are ordered by, and what checkout actually collects.
                      price: transport.totalAed,
                      period: "one-time · estimated",
                      note: "Our team will confirm the exact transport price based on your actual list of items.",
                      estimate: transportRange,
                      customQuote: transportNeedsCustomQuote,
                      Icon: Truck,
                      accent: "blue" as const,
                      features: [
                        "Pickup From Your Door",
                        "Loading & Unloading",
                        "Professional Handling",
                        "Fully Equipped Vehicle",
                      ],
                    }

                    const selfDropCard = {
                      key: "self_drop",
                      title: "Self Drop",
                      subtitle: "",
                      price: SELF_DROP_TOKEN_AED,
                      period: "token to book",
                      note: "Adjusted against your storage bill",
                      // A fixed token, not a tier price — nothing to estimate.
                      estimate: null as { lowAed: number; highAed: number } | null,
                      customQuote: false,
                      Icon: Warehouse,
                      accent: "blue" as const,
                      features: [
                        "Drop Off At Your Convenience",
                        "No Pickup Charge",
                        "Unloading Assistance",
                        "Same Secure Storage",
                      ],
                    }

                    let cards
                    if (deliveryMode === "self_drop") {
                      // The token is not a service price, so it does not compete
                      // with the monthly rate for the leading position.
                      cards = [storageCard, selfDropCard]
                    } else {
                      // Two real prices — cheaper one leads the row.
                      cards = transportNeedsCustomQuote
                        ? [storageCard, transportCard]
                        : [storageCard, transportCard]
                            .filter((c) => c.price > 0)
                            .sort((a, b) => a.price - b.price)
                    }

                    const accents = {
                      emerald: {
                        band: "bg-gradient-to-r from-emerald-500 to-green-600",
                        iconBg: "bg-emerald-100",
                        iconFg: "text-emerald-600",
                        tick: "bg-emerald-100 text-emerald-600",
                      },
                      blue: {
                        band: "bg-gradient-to-r from-blue-500 to-indigo-600",
                        iconBg: "bg-blue-100",
                        iconFg: "text-blue-600",
                        tick: "bg-blue-100 text-blue-600",
                      },
                    } as const

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6 max-w-3xl mx-auto items-stretch">
                        {cards.map(({ key, title, subtitle, price, period, note, estimate, customQuote, Icon, accent, features }) => {
                          const c = accents[accent]
                          return (
                            <div
                              key={key}
                              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col shadow-sm"
                            >
                              <div className="text-center mb-4">
                                <div className={`w-12 h-12 ${c.iconBg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                                  <Icon className={`w-6 h-6 ${c.iconFg}`} />
                                </div>
                                <h3 className="text-base font-bold text-slate-800">{title}</h3>
                                {subtitle ? (
                                  <p className="text-slate-500 text-xs mt-0.5">{subtitle}</p>
                                ) : null}
                              </div>

                              {customQuote ? (
                                <div className={`${c.band} rounded-xl py-4 px-4 text-center`}>
                                  <div className="text-sm font-semibold text-white leading-snug">
                                    Our team will get back to you regarding a customised quote
                                  </div>
                                </div>
                              ) : (
                                <div className={`${c.band} rounded-xl py-4 px-3 text-center`}>
                                  {/* An estimate is shown as a range. The band
                                      collapses to a single figure when the low
                                      end rounds onto the high one. */}
                                  {estimate && estimate.lowAed !== estimate.highAed ? (
                                    <div className="text-2xl sm:text-3xl font-bold text-white leading-none whitespace-nowrap">
                                      AED {estimate.lowAed.toLocaleString()}
                                      <span className="mx-1 font-normal text-white/70">–</span>
                                      {estimate.highAed.toLocaleString()}
                                    </div>
                                  ) : (
                                    <div className="text-3xl font-bold text-white leading-none">
                                      AED {price.toLocaleString()}
                                    </div>
                                  )}
                                  <div className="text-white/80 text-[11px] uppercase tracking-wide mt-1.5">
                                    {period}
                                  </div>
                                </div>
                              )}

                              {note ? (
                                <p className="text-[11px] text-slate-500 text-center mt-2.5 leading-snug">
                                  {note}
                                </p>
                              ) : null}

                              <div className="space-y-2 mt-4">
                                {features.map((feature) => (
                                  <div key={feature} className="flex items-center gap-2">
                                    <div className={`w-4 h-4 ${c.tick} rounded-full flex items-center justify-center flex-shrink-0`}>
                                      <Check className="w-2.5 h-2.5" />
                                    </div>
                                    <span className="text-slate-700 text-xs">{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )
                  })()}
                  {/* Summary Info - Compact */}
                  <div className="bg-slate-50 rounded-xl p-4 max-w-4xl mx-auto">
                    <h3 className="font-semibold text-slate-800 mb-3 text-center text-sm">Your Selection Summary</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="text-center">
                        <div className="text-xl font-bold text-slate-800">{formData.selectedItems.length}</div>
                        <div className="text-xs text-slate-600">Total Items</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-slate-800">
                          {formData.selectedItems.reduce((sum, item) => sum + item.quantity, 0)}
                        </div>
                        <div className="text-xs text-slate-600">Total Quantity</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-slate-800 capitalize">
                          {formData.storageType.replace('-', ' ')}
                        </div>
                        <div className="text-xs text-slate-600">Duration</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xl font-bold text-slate-800">
                          {apiEmirates.find((em) => em.city_slug === formData.emirate)?.city_name
                            ?? "UAE"}
                        </div>
                        <div className="text-xs text-slate-600">Location</div>
                      </div>
                    </div>
                  </div>

                  {/* What's Included - Compact */}
                  <div className="mt-6">
                    <h3 className="font-semibold text-slate-800 mb-3 text-center text-sm">What's Included</h3>
                    <div className="flex flex-wrap justify-center gap-2">
                      {[
                        { icon: Truck, label: "Door-to-door Pickup" },
                        { icon: Shield, label: "Secure" },
                        { icon: Wind, label: "Dust-Protected" },
                        { icon: Clock, label: "Flexible" },
                        { icon: Phone, label: "24/7 Support" }
                      ].map((feature, index) => {
                        const Icon = feature.icon
                        return (
                          <div key={index} className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-md shadow-sm border border-slate-200">
                            <Icon className="w-3.5 h-3.5 text-blue-600" />
                            <span className="text-xs text-slate-700">{feature.label}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>

          {/* Modern Navigation Buttons */}
          <div className="bg-white border-t border-slate-200 px-4 sm:px-6 md:px-8 py-4 sm:py-6">
            <div className="flex justify-between items-center gap-2">
              <m.button
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  whileHover={{ scale: currentStep === 1 ? 1 : 1.02 }}
                  whileTap={{ scale: currentStep === 1 ? 1 : 0.98 }}
                  className={`flex items-center gap-2 px-3 sm:px-4 md:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold transition-all ${
                    currentStep === 1
                      ? "invisible"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-sm"
                  }`}
                >
                  <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Back</span>
                </m.button>

                {currentStep < 3 ? (
                  <m.button
                    onClick={handleNext}
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    id={currentStep === 2 ? 'quote-step2-continue' : undefined}
                    // NO GTM click-class trigger here on purpose: the Request Quote
                    // conversion is the `request_quote` dataLayer event pushed in
                    // handleNext after the quotation is saved. A click trigger fires
                    // on validation failures and failed saves too.
                    className="flex items-center gap-2 px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold shadow-lg shadow-blue-200 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting && currentStep === 2 ? (
                      <>
                        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                      </>
                    )}
                  </m.button>
                ) : (
                  // Beyond the service radius there is no transport price, so
                  // there is nothing to confirm or collect — the team prices the
                  // run and follows up. Self drop is unaffected: that customer
                  // drives to us, so our vehicle range does not apply.
                  deliveryMode === 'transport' &&
                  formData.distanceKm !== null &&
                  formData.distanceKm > SERVICE_RADIUS_KM ? (
                    <div className="text-right max-w-sm">
                      <p className="text-sm font-semibold text-slate-800">
                        Our team will contact you
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        We&apos;ll be in touch shortly with a customised transport quote for
                        your address.
                      </p>
                    </div>
                  ) : (
                    <m.button
                      onClick={() => handleStorageSelection('shared')}
                      disabled={isSubmitting}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                      className="flex items-center gap-2 px-3 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg sm:rounded-xl text-sm sm:text-base font-semibold shadow-lg shadow-emerald-200 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span className="hidden sm:inline">Confirm Shared Storage</span>
                      <span className="sm:hidden">Confirm</span>
                    </m.button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Pickup Date Modal */}
        <AnimatePresence>
          {showPickupDateModal && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={() => setShowPickupDateModal(false)}
            >
              <m.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 20 }}
                className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close button */}
                <button
                  onClick={() => setShowPickupDateModal(false)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CalendarDays className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">
                    Schedule Your Pickup
                  </h3>
                  <p className="text-slate-600">
                    When would you like us to collect your items?
                  </p>
                </div>

                {/* Storage + transport summary, and what is collected now */}
                {(() => {
                  const pallets = calculatePallets(calculateTotalPoints(formData.selectedItems))
                  const transport = calculateTransportPrice(pallets)
                  const monthly = selectedStorageOption === 'closed'
                    ? calculateClosedSpacePricing(formData.selectedItems).totalCost
                    : calculateSharedSpacePricing(formData.selectedItems).totalCost
                  const selfDrop = deliveryMode === 'self_drop'
                  const outOfRange =
                    !selfDrop &&
                    formData.distanceKm !== null &&
                    formData.distanceKm > SERVICE_RADIUS_KM

                  const payNow = selfDrop ? SELF_DROP_TOKEN_AED : transport.totalAed

                  return (
                    <div className="bg-slate-50 rounded-xl p-4 mb-6 space-y-2.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">
                          {selectedStorageOption === 'closed' ? 'Closed' : 'Shared'} Storage
                        </span>
                        <span className="font-semibold text-slate-800">
                          AED {monthly.toLocaleString()}
                          <span className="text-slate-500 font-normal"> / month</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">
                          {selfDrop ? 'Self Drop booking token' : 'Door-to-door transport'}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {outOfRange ? 'Custom quote' : `AED ${payNow.toLocaleString()}`}
                        </span>
                      </div>

                      <div className="border-t border-slate-200 pt-2.5 flex items-center justify-between">
                        <span className="font-semibold text-slate-800">Pay now</span>
                        <span className="text-lg font-bold text-blue-600">
                          {outOfRange ? '—' : `AED ${payNow.toLocaleString()}`}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-snug">
                        {outOfRange
                          ? 'Your address is outside our standard pickup area, so our team will price the transport and contact you. No payment is taken now.'
                          : selfDrop
                            ? 'The booking token is adjusted against your storage bill. Monthly storage is billed separately.'
                            : 'One-time transport charge. Monthly storage is billed separately.'}
                      </p>
                    </div>
                  )
                })()}

                {/* Date Selection */}
                <div className="space-y-4 mb-6">
                  <label className="block">
                    <span className="text-sm font-medium text-slate-700 mb-2 block">
                      Select Pickup Date
                    </span>
                    <div className="relative">
                      <input
                        type="date"
                        value={selectedPickupDate}
                        onChange={(e) => setSelectedPickupDate(e.target.value)}
                        min={(() => {
                          // Today and tomorrow are not bookable, so the earliest
                          // pickup is two days out. Built from local parts because
                          // toISOString() is UTC and would shift the date back a
                          // day for anyone booking in the Dubai evening.
                          const d = new Date()
                          d.setDate(d.getDate() + 2)
                          const m = String(d.getMonth() + 1).padStart(2, '0')
                          const day = String(d.getDate()).padStart(2, '0')
                          return `${d.getFullYear()}-${m}-${day}`
                        })()}
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors text-slate-800"
                      />
                      <Calendar className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                    </div>
                  </label>

                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowPickupDateModal(false)}
                    className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleSubmitWithDate}
                    disabled={!selectedPickupDate || isSubmitting}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <>
                        <span>Proceed to Payment</span>
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>

                {/* Info Note */}
                <div className="mt-4 text-center">
                  <p className="text-xs text-slate-500">
                    You'll be redirected to our secure payment gateway
                  </p>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>

        {/* Mobile Selected Items Modal */}
        <AnimatePresence>
          {showMobileItemsModal && (
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end z-50"
              onClick={() => setShowMobileItemsModal(false)}
            >
              <m.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className="bg-white rounded-t-3xl w-full max-h-[85vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">Selected Items</h3>
                    <p className="text-sm text-slate-600">
                      {formData.selectedItems.reduce((acc, item) => acc + item.quantity, 0)} items
                    </p>
                  </div>
                  <button
                    onClick={() => setShowMobileItemsModal(false)}
                    className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-600" />
                  </button>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-3">
                    {formData.selectedItems.map((item, index) => {
                      const categoryId = getCategoryForItem(item.name)
                      const category = categories.find(c => c.id === categoryId)
                      const colors = getCategoryColors(category?.color || "blue")

                      return (
                        <div key={index} className="bg-slate-50 rounded-lg p-3 flex items-center gap-3">
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-slate-700 truncate">{item.name}</div>
                            <div className={`text-xs ${colors.text}`}>{category?.name}</div>
                            <div className="text-xs text-slate-500 mt-1">
                              {roundPoints(item.storagePoints)} points × {item.quantity} = {roundPoints(item.storagePoints * item.quantity)} points
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateItemQuantity(item.name, -1)}
                              className="w-8 h-8 rounded-lg bg-white border-2 border-slate-200 hover:border-slate-300 flex items-center justify-center"
                            >
                              <Minus className="w-4 h-4 text-slate-600" />
                            </button>
                            <span className="w-8 text-center text-sm font-bold text-slate-800">{item.quantity}</span>
                            <button
                              onClick={() => updateItemQuantity(item.name, 1)}
                              className={`w-8 h-8 rounded-lg ${colors.bg} ${colors.text} hover:opacity-80 flex items-center justify-center`}
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setFormData({
                                  ...formData,
                                  selectedItems: formData.selectedItems.filter((_, i) => i !== index)
                                })
                              }}
                              className="w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 flex items-center justify-center ml-1"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-slate-200 space-y-3">
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-600">Total Points:</span>
                      <span className="text-sm font-bold text-slate-800">
                        {roundPoints(calculateTotalPoints(formData.selectedItems))}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Storage Space:</span>
                      <span className="text-sm font-bold text-blue-600">
                        {calculateSharedSpacePricing(formData.selectedItems).chargeablesqft} sqft
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => setFormData({ ...formData, selectedItems: [] })}
                      variant="outline"
                      className="flex-1"
                    >
                      Clear All
                    </Button>
                    <Button
                      onClick={() => setShowMobileItemsModal(false)}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700"
                    >
                      Done
                    </Button>
                  </div>
                </div>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
    </div>
  )
}
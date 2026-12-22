import MergedGuide from "@/components/merged-guide"
import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import {
  Shield, Truck, Clock, CheckCircle2, Package, MapPin, Camera, Flame, Bug, Lightbulb, ShieldCheck,
  Ruler, Layers, CalendarDays, Sparkles, Star, Users, Lock, Boxes,
} from "lucide-react"
import SchemaScript from "@/components/schema-script"
import SiloBreadcrumb from "@/components/silo-breadcrumb"

import { manrope, sora } from "@/components/landing/fonts"
import { CtaBand } from "@/components/landing/page-hero"
import { LandingTrust } from "@/components/landing/landing-top"
import { LandingConnect } from "@/components/landing/landing-connect"
import { LandingReviews } from "@/components/landing/landing-reviews"
import { LandingSteps } from "@/components/landing/landing-services"
import { UspRail } from "@/components/landing/usp-rail"
import { FeatScroller } from "@/components/landing/feat-scroller"
import FaqAccordion from "@/components/landing/faq-accordion"
import s from "@/components/landing/landing.module.css"
import h from "./hero.module.css"
import Reveal from "./Reveal"
import { RentBeforeAfter, RentFacility, RentHero, RentProtection } from "@/components/silo/rent-extras"
import { getSeoOverride, withSeoMetadata, schemasWithOverride } from "@/lib/seo-override"
import { SeoExtraSections, SeoIntro } from "@/components/seo-extras"

const baseMetadata: Metadata = {
  title: { absolute: "Storage Dubai | Self Storage Dubai, Door-to-Door" },
  // Spec wording, minus its "free door-to-door pickup" — transport is charged,
  // and the site stopped advertising it as free in df0df39 / 166d65a.
  description: "Self storage in Dubai with door-to-door pickup. See sizes, how quotes work and how to get items back. Get a free quote from SafeStorage.",
  keywords: "self storage dubai flexible plans, storage with door-to-door pickup dubai, no lorry storage dubai, month to month storage dubai, book storage online dubai, storage unit near me pickup dubai",
  openGraph: {
    images: [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage Dubai" }],
    url: "https://safestorage.ae/self-storage-dubai",
    siteName: "SafeStorage Dubai",
    locale: "en_AE",
    type: "website",
  },
  alternates: {
    canonical: "https://safestorage.ae/self-storage-dubai",
    languages: { "en-AE": "https://safestorage.ae/self-storage-dubai", "ar-AE": "https://safestorage.ae/ar/self-storage-dubai", "x-default": "https://safestorage.ae/self-storage-dubai" },
  },
}

// Eight questions on this page (owner, 21 Dec 2026); other pages stay at five.
const allFaqs = [
  { q: "What is self storage and how does it work in Dubai?", a: "Self storage is a service where individuals or businesses rent secure storage space to keep their belongings. In Dubai, the most convenient model is door-to-door storage, offered by SafeStorage Dubai, where a team collects your items from your location, stores them in a secure facility, and delivers them back when needed. You pay a monthly fee based on the unit size you use. There are no long-term contracts, no lorry hire, and no heavy lifting required." },
  { q: "Is self storage in Dubai expensive?", a: "Not with SafeStorage. You pay only for the space your items actually occupy, so a typical one-bedroom apartment's contents cost far less than renting a larger home to keep them in. There is no truck rental, no deposit for equipment and no hidden handling fee. Transport for pickup and delivery is quoted separately, on your address and access. Longer prepaid plans reduce the effective monthly rate further. Get a free, itemised quote in minutes." },
  { q: "What types of items can I store at SafeStorage Dubai?", a: "SafeStorage accepts all furniture, household appliances, electronics, clothing and textiles, sports equipment (bicycles, golf clubs, surfboards), business inventory, documents and archive files, seasonal decorations, and vehicles in dedicated bays. Please note we do not store the following items: food or grocery items, liquids, detergents, cosmetics, ornaments or jewellery, medicines, and masala or spice items, as well as flammable liquids, hazardous chemicals, live animals, perishable food, and illegal goods. Call +971505773388 to check any specific item." },
  { q: "What is the minimum storage period?", a: "Storage is billed month to month with no long lock-in, and short stays for a renovation or a move are fine. Ask us about your dates and we confirm them in your quote." },
  { q: "What is the difference between self storage and warehouse storage?", a: "Warehouse storage is usually built for bulk commercial volumes. SafeStorage is a managed service for homes and smaller business needs: we collect, store on the space your goods use and deliver back." },
  { q: "What items cannot be stored?", a: "Hazardous, flammable and perishable goods, among others. The prohibited items page has the full list." },
  { q: "How do I book self storage at SafeStorage Dubai?", a: "Booking takes under five minutes. Get a quote online at safestorage.ae, call +971505773388, or WhatsApp with details about what you need to store. Our consultant recommends the right size, provides a clear price, and schedules a pickup at a time that suits you. Slots are typically available within 24–48 hours. Same-day pickup is available for bookings placed before 12 PM. You sign the storage agreement on pickup day — no paperwork needed in advance." },
  { q: "How do I get my items back from SafeStorage Dubai?", a: "Contact your dedicated storage consultant by phone, WhatsApp, or email and specify what you need — your entire unit, specific boxes, or individual items. Our team schedules delivery within 24–48 hours to your Dubai address. Partial retrievals (taking some items while leaving the rest in storage) are fully supported. There is no penalty for early retrieval and no restriction on how many retrievals you can request." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allFaqs.map(item => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a
    }
  }))
}

const pageSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://safestorage.ae/self-storage-dubai#webpage',
    name: 'Self Storage Dubai — Flexible Plans, No Lorry Needed',
    description: 'Self storage in Dubai with door-to-door pickup — no need to rent a truck. Flexible monthly plans, secure units, 24/7 CCTV. Book online in minutes.',
    url: 'https://safestorage.ae/self-storage-dubai',
    isPartOf: { '@id': 'https://safestorage.ae/#website' },
    about: { '@id': 'https://safestorage.ae/#business' },
    inLanguage: 'en-AE',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Self Storage Dubai',
    description: 'Flexible self storage in Dubai with door-to-door service. Secure storage with 24/7 security.',
    provider: { '@id': 'https://safestorage.ae/#organization' },
    areaServed: { '@type': 'City', name: 'Dubai' },
    url: 'https://safestorage.ae/self-storage-dubai',
    serviceType: 'Self Storage',
  },
]

const why = [
  { Icon: Shield, title: "Security that's visible", body: "24/7 CCTV, controlled entry, logged access, regular patrols." },
  { Icon: Truck, title: "Door-to-door help", body: "Optional packing, pickup, and re-delivery anywhere in Dubai." },
  { Icon: Clock, title: "Flexible plans", body: "Short or long stays, monthly billing, easy upgrades." },
  { Icon: CheckCircle2, title: "Transparent quotes", body: "No hidden fees; our advisors right-size your unit to avoid overpaying." },
  { Icon: Package, title: "Customer care", body: "WhatsApp support, weekend slots, and photo inventory on request." },
]

const sizes = [
  { size: "10–20 sq ft", label: "Small", fits: ["8–12 medium boxes", "Hand luggage", "Small appliances", "Documents"] },
  { size: "30–45 sq ft", label: "Studio", fits: ["20–30 boxes", "A bicycle", "TV and electronics", "Side tables"] },
  { size: "55–75 sq ft", label: "1-bed", fits: ["Mattress and bed frame", "Sofa", "TV unit", "30–40 boxes", "Small wardrobes"] },
  { size: "85–110 sq ft", label: "2-bed", fits: ["Large sofa set", "Multiple beds", "Dining table", "White goods", "50–70 boxes"] },
  { size: "130–160 sq ft", label: "3-bed", fits: ["Full apartment contents", "Seasonal items", "Sports gear", "Large furniture pieces"] },
]

// `anim` = how the icon acts out the point (see hero.module.css)
const security = [
  { Icon: Camera, label: "24/7 CCTV surveillance", anim: "pan" },
  { Icon: Flame, label: "Fire protection systems", anim: "flicker" },
  { Icon: Bug, label: "Pest management protocols", anim: "wiggle" },
  { Icon: Lightbulb, label: "Well-lit corridors", anim: "glow" },
  { Icon: ShieldCheck, label: "Regular security patrols", anim: "pulse" },
] as const

const needs = [
  { Icon: Boxes, t: "Short on space", b: "Compact homes, no room for seasonal or spare items.", anim: "squeeze" },
  { Icon: Truck, t: "Always on the move", b: "Lease gaps, relocations and long trips abroad.", anim: "drive" },
  { Icon: Shield, t: "No lorry, no lifting", b: "We pack, load and move everything for you.", anim: "drop" },
  { Icon: Clock, t: "Back in 24–48 hours", b: "Call or WhatsApp and we deliver to your door.", anim: "spin" },
] as const

// colour emoji per plan (owner's choice: "real images" on these cards)
const plans = [
  { e: "🏠", t: "Personal storage", b: "Households, students and individuals.", href: "/personal-storage-dubai" },
  { e: "🛋️", t: "Furniture storage", b: "For renovations and relocations.", href: "/personal-storage-dubai/furniture-storage" },
  { e: "🏢", t: "Business storage", b: "Inventory, documents and equipment.", href: "/business-storage-dubai" },
  { e: "🚗", t: "Vehicle storage", b: "Covered bays for cars and bikes.", href: "/personal-storage-dubai/car-storage" },
  { e: "🎓", t: "Student storage", b: "Short-term plans for semester breaks.", href: "/personal-storage-dubai/student-storage" },
  { e: "✈️", t: "Expat storage", b: "Leaving or returning to Dubai.", href: "/personal-storage-dubai/expat-storage" },
  { e: "🏭", t: "Storage in Al Quoz", b: "Warehouse overflow, studios and villas.", href: "/locations/dubai/al-quoz" },
  { e: "🌆", t: "Storage in Dubai Marina", b: "Apartments and holiday homes.", href: "/locations/dubai/dubai-marina" },
  { e: "💼", t: "Storage in Business Bay", b: "Offices, stock and documents.", href: "/locations/dubai/business-bay" },
]

// Child pages not already linked elsewhere on this page.
const more = [
  { t: "Local self storage", b: "Collection from your area of Dubai.", href: "/self-storage-dubai/local-self-storage" },
  { t: "Short-term storage", b: "For a move, a renovation or a lease gap.", href: "/self-storage-dubai/short-term" },
  { t: "Long-term storage", b: "For postings abroad and items you rarely use.", href: "/self-storage-dubai/long-term" },
  { t: "Monthly storage", b: "Billed month to month.", href: "/self-storage-dubai/monthly-storage" },
  { t: "Unit sizes", b: "What fits in each size.", href: "/self-storage-dubai/unit-sizes" },
  { t: "Storage size calculator", b: "Estimate the space you need.", href: "/self-storage-dubai/storage-calculator" },
  { t: "Storage room", b: "A space sized to your belongings.", href: "/self-storage-dubai/storage-room" },
  { t: "Storage services", b: "Packing, pickup, storage and return.", href: "/self-storage-dubai/storage-services" },
  { t: "Insurance", b: "How cover works for stored goods.", href: "/self-storage-dubai/insurance" },
  { t: "Self storage or a warehouse lease", b: "Which one suits your stock.", href: "/self-storage-dubai/vs-warehouse-rental" },
  { t: "Prohibited items", b: "What cannot go into storage.", href: "/self-storage-dubai/prohibited-items" },
]

/** Stagger index for an animated card. */
const idx = (i: number) => ({ ["--i" as string]: i }) as CSSProperties


// Areas with a real location page link to it; the rest stay as plain labels.
const areas: { area: string; slug?: string }[] = [
  { area: "Dubai Marina", slug: "dubai-marina" },
  { area: "JLT" },
  { area: "JVC", slug: "jumeirah-village-circle" },
  { area: "Jumeirah", slug: "jumeirah" },
  { area: "Downtown", slug: "downtown-dubai" },
  { area: "Business Bay", slug: "business-bay" },
  { area: "Al Quoz" },
  { area: "Al Barsha", slug: "al-barsha" },
  { area: "Deira", slug: "deira" },
  { area: "Bur Dubai" },
  { area: "Mirdif", slug: "mirdif" },
  { area: "Silicon Oasis", slug: "dubai-silicon-oasis" },
  { area: "Motor City" },
  { area: "Dubai South" },
  { area: "DIP", slug: "dubai-investment-park" },
  { area: "Al Quasis" },
  { area: "Dubai Hills", slug: "dubai-hills" },
]


// Per-field overrides from the back office (modules/seo_pages). Every field
// falls back to the hard-coded text in this file when unset; ISR so a missed
// feed read self-heals within the hour.
export const revalidate = 3600
export async function generateMetadata(): Promise<Metadata> {
  return withSeoMetadata(baseMetadata, await getSeoOverride("/self-storage-dubai"))
}

export default async function SelfStorageDubaiPage() {
  const o = await getSeoOverride("/self-storage-dubai")
  return (
    <>
      <SiloBreadcrumb
        trail={[
          { name: "Home", href: "/" },
          { name: "Self Storage Dubai" },
        ]}
      />
      {/* FAQPage rides with the page schemas so it is in the server HTML,
          not injected after hydration by next/script. */}
      <SchemaScript schema={schemasWithOverride([...pageSchemas, faqSchema], o)} />

      <div className={`${s.page} ${sora.variable} ${manrope.variable}`}>
        <RentHero path="/self-storage-dubai" h1={o?.h1} />

        <LandingTrust />
        <SeoIntro override={o} />

        <LandingSteps />

        <RentFacility />

        {/* WHY */}
        <section className={s.wrap} id="why">
          <div className={`${s.darkBand} ${s.whyBand}`}>
            <div className={`${s.howHead} ${s.bandHead}`}>
              <div>
                <span className={s.howEyebrow}>Why SafeStorage</span>
                <h2>
                  Why Dubai chooses <em>SafeStorage.</em>
                </h2>
              </div>
            </div>
            <FeatScroller>
              {why.map(({ Icon, title, body }) => (
                <div className={s.feat} key={title}>
                  <div className={s.featIcon} aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </FeatScroller>
            <p className={s.scrollHint}>Swipe for more →</p>
          </div>
        </section>

        {/* SIZES */}
        <section className={`${s.section} ${s.wrap}`} id="sizes">
          <UspRail
            head={
              <div className={s.uspHead}>
                <span className={s.howEyebrow}>Sizes &amp; what fits</span>
                <h2>
                  The right size is the <em>easiest way to save.</em>
                </h2>
                <p className={s.splitBlurb} style={{ marginBottom: 0 }}>
                  Our team helps you select the perfect unit based on your inventory, so you never pay for
                  space you don&apos;t need.
                </p>
              </div>
            }
          >
            {sizes.map((u, i) => (
              <article className={s.usp} key={u.size}>
                <span className={s.uspNum} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={s.uspIcon} aria-hidden="true">
                  <Boxes />
                </div>
                <h3>
                  {u.size} <span style={{ color: "var(--accent)" }}>· {u.label}</span>
                  <small style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--muted)", marginTop: 4 }}>
                    (Estimated)
                  </small>
                </h3>
                <ul className={s.bulletList}>
                  {u.fits.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </article>
            ))}
            <article className={`${s.usp} ${s.panelAccent}`}>
              <div className={s.uspIcon} aria-hidden="true">
                <Ruler />
              </div>
              <h3>Need help choosing?</h3>
              <p>Use our Storage Unit Size Guide to compare volume and get a precise recommendation.</p>
              <p style={{ marginTop: 18 }}>
                <Link className={`${s.btn} ${s.btnAccent}`} href="/self-storage-dubai/storage-units">
                  View Size Guide →
                </Link>
              </p>
            </article>
          </UspRail>
          <p className={s.scrollHint}>Swipe for more →</p>
        </section>

        {/* SHORT OR LONG TERM */}
        <section className={`${s.section} ${s.wrap}`} id="terms" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Your choice</span>
              <h2>
                Short-term or long-term — <em>your choice.</em>
              </h2>
            </div>
          </div>
          <div className={s.duo}>
            <div className={`${s.panel} ${s.panelHover}`}>
              <div className={s.panelIcon} aria-hidden="true">
                <CalendarDays size={20} color="var(--accent)" />
              </div>
              <h3>Short-Term Storage</h3>
              <p>
                Flying out for summer, renovating your kitchen, or waiting on a handover? Store for a few weeks with
                flexible renewals. Perfect for transitions, moves, and temporary needs.
              </p>
              <ul className={s.checkList}>
                <li>Week-to-week or monthly options</li>
                <li>No long-term commitment</li>
                <li>Easy extension or termination</li>
              </ul>
            </div>
            <div className={`${s.panel} ${s.panelHover} ${s.panelAccent}`}>
              <div className={s.panelIcon} aria-hidden="true" style={{ background: "#fff" }}>
                <Layers size={20} color="var(--accent)" />
              </div>
              <h3>Long-Term Storage</h3>
              <p>
                Need stable, long-term storage? Months or years, billed monthly. Ideal for
                businesses, extended travel, or permanent downsizing.
              </p>
              <ul className={s.checkList}>
                <li>No maximum term</li>
                <li>Packed and racked for the duration</li>
                <li>Change what you store as needs change</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECURITY — illustrated grid shared with the rent page */}
        <RentProtection />

        {/* AREAS */}
        <section className={`${s.section} ${s.wrap}`} id="areas" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Coverage</span>
              <h2>
                Areas we serve <em>across Dubai.</em>
              </h2>
            </div>
            <p>We cover popular neighborhoods across Dubai with door-to-door services.</p>
          </div>
          {/* Two marquee rows running in opposite directions. Each row renders
              its list twice for a seamless loop; the copy is aria-hidden and
              out of the tab order. Pauses on hover, static for reduced motion. */}
          <div className={s.areaMarquees}>
            {[areas.slice(0, 9), areas.slice(9)].map((row, r) => (
              <div className={s.marquee} key={r}>
                <div className={`${s.marqueeTrack} ${r === 1 ? s.marqueeReverse : ""}`}>
                  {[0, 1].map((copy) => (
                    <ul className={`${s.marqueeGroup} ${s.chipGroup}`} aria-hidden={copy === 1 || undefined} key={copy}>
                      {row.map(({ area, slug }) => (
                        <li key={area}>
                          {slug ? (
                            <Link className={s.chip} href={`/locations/dubai/${slug}`} tabIndex={copy === 1 ? -1 : undefined}>
                              <MapPin size={13} style={{ display: "inline", marginRight: 6, verticalAlign: "-2px", color: "var(--accent)" }} />
                              {area}
                            </Link>
                          ) : (
                            <span className={`${s.chip} ${s.chipMuted}`}>{area}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className={s.chipsNote} style={{ textAlign: "left", marginTop: 18 }}>
            Don&apos;t see your area? <Link href="/contact" style={{ color: "var(--accent)", fontWeight: 600 }}>Contact us</Link>{" "}
            — we likely serve your location too!
          </p>
        </section>

        {/* BRIEF 2026-12-17: types, journey, comparison */}
        <section className={`${s.section} ${s.wrap}`} id="types" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Types of storage</span>
              <h2>
                Self storage in Dubai <em>for homes and businesses.</em>
              </h2>
            </div>
            <p>
              Self storage gives you extra space for furniture, belongings, stock and equipment. SafeStorage runs it as a
              managed service: we arrange collection, transport, storage and return, so you do not organise each step.
            </p>
          </div>
          <div className={s.miniGrid}>
            {[
              { t: "Personal and household", b: "Boxes, appliances and the contents of a spare room.", href: "/personal-storage-dubai" },
              { t: "Furniture and apartment", b: "Sofas, beds and wardrobes between leases or during works.", href: "/personal-storage-dubai/furniture-storage" },
              { t: "Business inventory", b: "Stock, samples and office equipment without a warehouse lease.", href: "/business-storage-dubai" },
              { t: "Documents and archives", b: "Permitted records you must keep but rarely open.", href: "/business-storage-dubai/document-storage" },
            ].map(({ t: title, b, href }) => (
              <Link className={`${s.miniCard} ${s.miniLink}`} href={href} key={title}>
                <div><b>{title}</b><small>{b}</small></div>
                <span className={s.miniArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <h3 className={s.miniHead}>How it works</h3>
          <ol className={s.stepper}>
            {[
              "Tell us what you want to store, roughly how much, and for how long.",
              "We estimate the space from your list or photos.",
              "You choose a collection date and any packing help.",
              "We collect, wrap and store your belongings in our warehouse.",
              "Ask for items back whenever you need them. We deliver to your door.",
            ].map((step, i) => (
              <li className={s.stepperItem} key={step}>
                <span className={s.stepperDot}>{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <h3 className={s.miniHead}>Self storage or warehouse storage?</h3>
          <div className={s.duo}>
            <div className={s.panel}>
              <h3>What SafeStorage provides</h3>
              <ul className={s.checkList}>
                <li>Managed, shared storage billed on the space your goods use</li>
                <li>Collection, packing and delivery arranged for you</li>
                <li>Space that goes up or down as you add or take items back</li>
                <li>Suited to homes, relocations and smaller business needs</li>
              </ul>
            </div>
            <div className={s.panel}>
              <h3>Traditional warehouse storage</h3>
              <ul className={s.checkList}>
                <li>Often built for larger commercial volumes</li>
                <li>May need a more fixed amount of space</li>
                <li>Transport usually coordinated separately</li>
                <li>Suited to bulk stock and logistics</li>
              </ul>
            </div>
          </div>
          <p className={s.chipsNote} style={{ textAlign: "left", marginTop: 14 }}>
            Looking for the cost? See <Link href="/self-storage-dubai/prices" style={{ color: "var(--accent)", fontWeight: 600 }}>storage prices in Dubai</Link>, or{" "}
            <Link href="/self-storage-dubai/storage-space-for-rent" style={{ color: "var(--accent)", fontWeight: 600 }}>storage space for rent</Link> by the square foot.
          </p>
        </section>

        {/* PRICING */}
        <section className={`${s.section} ${s.wrap}`} id="pricing" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Pricing</span>
              <h2>
                Pricing factors &amp; <em>how quotes work.</em>
              </h2>
            </div>
            <p>
              Storage pricing depends on several factors. Understanding these helps you make informed decisions and
              avoid surprises.
            </p>
          </div>
          <div className={s.duo}>
            <div className={s.panel}>
              <h3>Key pricing factors</h3>
              <div className={s.factorList}>
                {[
                  { Icon: Boxes, label: "Unit size and capacity" },
                  { Icon: Layers, label: "Floor level and accessibility" },
                  { Icon: CalendarDays, label: "Storage duration and contract terms" },
                  { Icon: Package, label: "Additional services (packing, pickup)" },
                ].map(({ Icon, label }) => (
                  <div className={s.factorRow} key={label}>
                    <span className={s.factorIcon} aria-hidden="true">
                      <Icon />
                    </span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={s.panel}>
              <h3>How to get your quote</h3>
              <ol className={s.stepper}>
                {[
                  "Share your inventory list or photos",
                  "Tell us your neighborhood and timeline",
                  "Select any additional services",
                  "Receive a clear, itemized quote",
                  "No hidden fees or surprises",
                ].map((step, i) => (
                  <li className={s.stepperItem} key={step}>
                    <span className={s.stepperDot}>{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className={s.howCta}>
            <span>Get a tailored quote — no guesswork, no overpaying.</span>
            <Link className={`${s.btn} ${s.btnAccent}`} href="/get-quote">
              Get Your Quote →
            </Link>
            <Link className={s.howMore} href="/self-storage-dubai/prices">
              View Pricing Guide
            </Link>
          </div>
        </section>

        <RentBeforeAfter />

        <LandingReviews />

        {/* FAQ */}
        <section className={`${s.section} ${s.wrap}`} id="faq" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Good to know</span>
              <h2>
                FAQs: self storage <em>in Dubai.</em>
              </h2>
            </div>
            <p>
              Have more questions? <Link href="/faq" style={{ color: "var(--accent)", fontWeight: 600 }}>View all FAQs →</Link>
            </p>
          </div>
          <FaqAccordion items={o?.faqs ?? allFaqs} max={8} />
        </section>

        <CtaBand
          title="Ready to Free Up Space?"
          blurb="Get your personalized storage solution today. Quick quotes, flexible terms, and professional service."
          ctaLabel="Get Quick Quote"
          whatsAppLabel="WhatsApp Us"
          callLabel="Call Now"
        />

        {/* GUIDE — the long-form copy condensed into short icon cards */}
        <section className={`${s.section} ${s.wrap}`} id="guide">
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>The guide</span>
              <h2>
                Self storage Dubai — <em>no lorry needed.</em>
              </h2>
            </div>
            <p>
              A team collects from your door, stores your items securely and delivers them back whenever you need
              them.
            </p>
          </div>

          <h3 className={s.miniHead}>Why Dubai needs it</h3>
          <Reveal>
            <div className={s.miniGrid}>
              {needs.map(({ Icon, t: title, b, anim }, i) => (
                <div className={`${s.miniCard} ${h.plan} ${h.lift}`} style={idx(i)} key={title}>
                  <span className={`${s.miniIcon} ${h.planIcon} ${h[anim]}`} aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <b>{title}</b>
                    <small>{b}</small>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <h3 className={s.miniHead}>Plans for every need</h3>
          <Reveal>
            <div className={`${s.miniGrid} ${s.miniGrid3}`}>
              {plans.map(({ e, t: title, b, href }, i) => (
                <Link className={`${s.miniCard} ${s.miniLink} ${h.plan}`} style={idx(i)} href={href} key={title}>
                  <span className={`${s.miniIcon} ${h.planIcon}`} aria-hidden="true">
                    <span className={h.emoji}>{e}</span>
                  </span>
                  <div>
                    <b>{title}</b>
                    <small>{b}</small>
                  </div>
                  <span className={s.miniArrow} aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </Reveal>

          <div className={s.miniFacts}>
            <span><CheckCircle2 aria-hidden="true" /> Pay only for the space you use</span>
            <span><CheckCircle2 aria-hidden="true" /> No deposit or admin fees</span>
            <span><CheckCircle2 aria-hidden="true" /> Month to month billing</span>
            <span><CheckCircle2 aria-hidden="true" /> Card, bank, cash, Apple &amp; Google Pay</span>
          </div>
        </section>

        <MergedGuide
          id="choose"
          title="Which storage do you need?"
          intro="Start from what you are storing and why. These four cover most bookings."
          items={[["A flat or villa between homes", "Furniture and cartons are collected, listed on an inventory and held until your new address is ready."], ["A room you want back", "Store the seasonal, spare or rarely used things and keep the daily ones at home. Add or remove items as your needs change."], ["Business stock and files", "Stock, fixtures and archive boxes move out of the office, listed so you can ask for particular items back."], ["Cars and bikes", "Cars, motorbikes and bicycles can be stored along with household items."]]}
        />

        <section className={`${s.section} ${s.wrap}`} id="more" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Explore</span>
              <h2>
                More on <em>storage in Dubai.</em>
              </h2>
            </div>
          </div>
          <div className={`${s.miniGrid} ${s.miniGrid3}`}>
            {more.map(({ t: title, b, href }) => (
              <Link className={`${s.miniCard} ${s.miniLink}`} href={href} key={href}>
                <div>
                  <b>{title}</b>
                  <small>{b}</small>
                </div>
                <span className={s.miniArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>

        <LandingConnect />
        <SeoExtraSections override={o} />
      </div>
    </>
  )
}

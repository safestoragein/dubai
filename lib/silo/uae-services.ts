import type { Metadata } from "next"
import type { SiloPageContent } from "./types"
import { metadataFor } from "./registry"

/**
 * UAE-WIDE SERVICE PAGES · /self-storage-uae, /personal-storage-uae, /business-storage-uae
 *
 * These sit NEXT TO the Dubai service hubs (/self-storage-dubai and friends), which are
 * untouched. They exist for people searching by country rather than by city.
 *
 * SCOPE HONESTY: goods are collected from every emirate and stored at our secure
 * facility in Dubai Investment Park. Same-day pickup is a Dubai-only service. No page here
 * claims a facility anywhere else, and per the owner rule for AE pages there are no
 * prices anywhere — no AED / Dhs / dirham figures.
 *
 * DOORWAY-PAGE RULE (see types.ts): each page below is written for its own audience.
 * Nothing is shared between them except the factual coverage table, which differs in its
 * links per page.
 *
 * These are hub-mode pages (no data-driven children), rendered by LandingSiloPage with
 * `hub`, the same way /self-storage-abu-dhabi is. They are deliberately NOT in SILO_PAGES.
 */

const SELF = "/self-storage-uae"
const PERSONAL = "/personal-storage-uae"
const BUSINESS = "/business-storage-uae"

/** Metadata with the UAE brand (metadataFor hard-codes the Dubai one for the Dubai silos). */
export function uaeMetadata(content: SiloPageContent): Metadata {
  const base = metadataFor(content)
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      siteName: "SafeStorage UAE",
      images: [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage UAE" }],
    },
  }
}

/* ================================ SELF STORAGE ================================ */
export const UAE_SELF_STORAGE: SiloPageContent = {
  silo: "s16",
  path: SELF,
  crumb: "Self Storage UAE",
  navLabel: "Self storage in the UAE",
  navBlurb: "Collected from any emirate, stored at our Dubai facility, delivered back on request.",
  title: "Self Storage UAE | Door-to-Door Collection, Any Emirate",
  description:
    "Self storage across the UAE: we wrap and collect from Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah and Fujairah, and store at our Dubai facility.",
  keywords:
    "self storage uae, self storage in uae, storage uae, storage units uae, uae storage company, self storage emirates, storage company uae, storage across uae",
  ogTitle: "Self Storage UAE",
  h1: "Self Storage UAE: Collected From Any Emirate, Stored in Dubai",
  introH2: "Self storage across the UAE, in brief",
  areaServed: "United Arab Emirates",
  serviceType: "Self storage",
  schemaDescription:
    "Self storage for the whole UAE: door-to-door collection from every emirate, secure storage at our Dubai Investment Park facility, delivery back on request.",
  hero: [
    "Self storage in the UAE is usually described emirate by emirate, but people do not live that way: a family leaves a villa in Sharjah, a company outgrows an office in Abu Dhabi, a student heads home from Al Ain for the summer. We run one facility, in Dubai Investment Park, and we come to you wherever you are in the country. If you are in Dubai itself, the detail is on [self storage in Dubai](/self-storage-dubai).",
    "You do not drive to a unit. We wrap and barcode your things at your door, collect them, and hold them in a secure, monitored facility. When you want something back, we deliver it to the address you give.",
    "This page explains how that works for each emirate, what to ask any storage company before you sign, and how to get a quote.",
  ],
  sections: [
    {
      kind: "table",
      h2: "How we serve each emirate",
      intro:
        "Every emirate is covered by collection from your door. What differs is the journey, not the service, and the same-day option applies to Dubai only.",
      columns: ["Emirate", "How it works", "More detail"],
      rows: [
        ["Dubai", "Collected across the districts, with same-day pickup on bookings confirmed in time", "[Self storage in Dubai](/self-storage-dubai)"],
        ["Abu Dhabi", "Collected from the island and the mainland districts, stored in Dubai", "[Self storage in Abu Dhabi](/self-storage-abu-dhabi)"],
        ["Sharjah", "Collected from the district, stored in Dubai, which is the short drive down the road", "[Self storage in Sharjah](/self-storage-sharjah)"],
        ["Ajman", "Collected from the district, stored in Dubai", "[Self storage in Ajman](/self-storage-ajman)"],
        ["Al Ain", "Collected from the city, stored in Dubai", "[Storage in Al Ain](/locations/al-ain)"],
        ["Ras Al Khaimah", "Collected from the district, stored in Dubai", "[Storage in Ras Al Khaimah](/locations/ras-al-khaimah)"],
        ["Fujairah", "Collected from the east coast, stored in Dubai", "[Storage in Fujairah](/locations/fujairah)"],
      ],
      note: "Umm Al Quwain is served in the same way. See all our [storage locations across the UAE](/locations).",
    },
    {
      kind: "prose",
      h2: "Why one facility serves seven emirates",
      paras: [
        "Most of what people store is not touched for months. A sofa, a bike, boxed winter clothes, a filing cabinet: none of it needs to be ten minutes from your door, it needs to be safe and findable. Putting it in one well-run facility rather than in seven small ones means one set of security, one inventory system and one team that knows where everything is.",
        "Dubai Investment Park is on the road network that links the emirates, which is why collection from Sharjah, Abu Dhabi and the others works as a normal service rather than a special request. We will tell you honestly, when you ask, how far your address is and what that means for the timing.",
      ],
    },
    {
      kind: "steps",
      h2: "How self storage works with us",
      items: [
        { h: "Tell us where you are", p: "The emirate, the district, the building and the floor, plus a rough idea of what you are storing and for how long." },
        { h: "Get a written quote", p: "From a description, a few photos or a quick video call. The quote is written down before anything is booked." },
        { h: "We wrap and collect", p: "Furniture is wrapped at your door, boxes are sealed, and every item goes on a barcoded inventory that you can ask to see." },
        { h: "Your things are held securely", p: "In a monitored facility, billed monthly on the space you actually use, with no lock-in." },
        { h: "Delivery back when you want it", p: "One box or the whole lot, to any address we serve. Tell us the day and we plan the run." },
      ],
    },
    {
      kind: "checklist",
      h2: "What to ask any storage company in the UAE",
      intro: "These questions put different quotes on the same footing, whoever you end up choosing.",
      items: [
        "Do you collect from my address, or do I have to bring everything to a unit myself?",
        "Is there a lock-in or minimum term, and what happens to the bill if I need the space for less time than planned?",
        "Is everything listed on an inventory, so I can see what is held and ask for one item back?",
        "Is the facility monitored, and who can walk in besides me?",
        "Can I get items delivered to a different address from where they were collected?",
        "Is anything excluded, and is that written down, not discovered on the day?",
      ],
      note: "Our answer to all six is on this page and in the [FAQ](/faq). If a question matters to you and it is not covered, ask it when you request a quote.",
    },
    {
      kind: "prose",
      h2: "Choosing the right page for your situation",
      paras: [
        "If what you are storing is mostly from a home, read [personal storage across the UAE](/personal-storage-uae). If it is stock, documents or equipment for a company, read [business storage across the UAE](/business-storage-uae). If you are moving as well as storing, our [movers and packers in the UAE](/moving-storage-uae) page covers the packing and the move together.",
        "If you only need a short stay, say so when you ask for a quote. Storage is billed monthly with no lock-in, so a stay of a few weeks is a normal booking, not an exception.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do you really cover the whole UAE?",
      a: "We collect from Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah and Fujairah, and our storage facility is in Dubai Investment Park. Umm Al Quwain is served in the same way. Send your address and we will confirm collection before you commit to anything.",
    },
    {
      q: "Where are my things stored?",
      a: "In our secure, monitored facility in Dubai Investment Park, on a barcoded inventory. That is true whichever emirate they were collected from.",
    },
    {
      q: "Is same-day pickup available outside Dubai?",
      a: "Same-day pickup is a Dubai service. From the other emirates we agree a collection day with you, usually within a short time of booking. Tell us how urgent it is and we will say what is possible.",
    },
    {
      q: "Do I have to sign a long contract?",
      a: "No. Storage is billed monthly on the space your things use, with no lock-in, so you can stay for a few weeks or for a year and stop when you want to.",
    },
    {
      q: "Can I get something back without collecting it myself?",
      a: "Yes. We deliver one box or the whole lot to any address we serve. Tell us what you need and which day, and we plan the run.",
    },
    {
      q: "How do I get a quote?",
      a: "Use the [quote form](/get-quote) or call us. Give your emirate and district, a rough list of what you are storing and the length of stay. The quote is written and itemised.",
    },
  ],
  cta: {
    h2: "Storing from anywhere in the UAE?",
    p: "Tell us your emirate, your district and what you are storing, and we will confirm collection and send a written quote.",
  },
  siblings: [],
}

/* ============================== PERSONAL STORAGE ============================== */
export const UAE_PERSONAL_STORAGE: SiloPageContent = {
  silo: "s16",
  path: PERSONAL,
  crumb: "Personal Storage UAE",
  navLabel: "Personal storage in the UAE",
  navBlurb: "Household goods, furniture, cars and keepsakes, collected from your home in any emirate.",
  title: "Personal Storage UAE | Home Contents Collected Safely",
  description:
    "Personal storage across the UAE for furniture, boxes, bikes and belongings. We collect from your home in any emirate and hold it safely at our Dubai facility.",
  keywords:
    "personal storage uae, personal storage in uae, household storage uae, home storage uae, furniture storage uae, storage for expats uae, home contents storage uae",
  ogTitle: "Personal Storage UAE",
  h1: "Personal Storage UAE: Your Home's Contents, Collected and Kept Safe",
  introH2: "Personal storage across the UAE, in brief",
  areaServed: "United Arab Emirates",
  serviceType: "Personal storage",
  schemaDescription:
    "Personal and household storage for the whole UAE: collection from your home in any emirate, secure storage at our Dubai Investment Park facility.",
  hero: [
    "Personal storage in the UAE is mostly about timing. Leases end on one date and the next one starts on another, a contract finishes before a flight, a villa is being repainted, a child is away at university. The things in your home are not the problem; the gap is. Our [self storage across the UAE](/self-storage-uae) service fills it, and this page is about how households use it. For the Dubai-specific version, see [personal storage in Dubai](/personal-storage-dubai).",
    "We come to your home in any emirate, wrap and barcode everything at the door, and hold it at our Dubai Investment Park facility. You never carry a box to a unit.",
    "Below are the situations we are asked about most, what usually works, and the questions worth asking before you book.",
  ],
  sections: [
    {
      kind: "table",
      h2: "Common household situations",
      intro: "Each is an everyday case, and each has a usual way of handling it.",
      columns: ["Situation", "What usually works", "Start here"],
      rows: [
        ["Between two leases", "Collect on the last day, store through the gap, deliver to the new home on the day you pick", "[Moving and storage](/moving-storage-uae)"],
        ["Leaving the country", "Store a few pieces for your return, or the whole home while you decide", "[Expat storage](/personal-storage-dubai/expat-storage)"],
        ["Furniture you cannot fit", "Keep the pieces you love and rotate the rest in and out", "[Furniture storage](/personal-storage-dubai/furniture-storage)"],
        ["A motorbike or bicycle", "Stored indoors, covered, for the summer or a long trip", "[Bike storage](/personal-storage-dubai/motorbike-storage)"],
        ["Students on a break", "A few boxes for the holidays, collected from the hall or the flat", "[Student storage](/personal-storage-dubai/student-storage)"],
        ["Electronics and keepsakes", "Boxed, labelled and kept somewhere dry and monitored", "[Electronics storage](/personal-storage-dubai/electronics-storage)"],
      ],
      note: "Those links point to our Dubai pages, which have the detail for each item type. The service itself is the same in every emirate.",
    },
    {
      kind: "prose",
      h2: "A home in one emirate, a job in another",
      paras: [
        "It is common to live in Sharjah or Ajman and work in Dubai, or to be posted to Abu Dhabi while a family home stays put elsewhere. When the lease and the posting change on different dates, what happens to the furniture is the awkward part. Because we collect from all of these and store in one place, the same inventory follows you whichever emirate you end up in.",
        "If the family is still deciding where to live, say so. We would rather quote for a flexible stay than for a date that is going to move.",
      ],
    },
    {
      kind: "steps",
      h2: "How personal storage works",
      items: [
        { h: "Describe what you have", p: "Rooms, large pieces, the number of boxes, and anything fragile. A short video call is enough." },
        { h: "Choose a collection day", p: "At your address, in the emirate you are in, with a time window that suits the building." },
        { h: "We wrap and take it", p: "Furniture is wrapped and what comes apart is taken apart and labelled, all recorded on a barcoded inventory." },
        { h: "It is kept for as long as you need", p: "Billed monthly on the space used, with no lock-in, so a short gap does not become a long commitment." },
        { h: "Delivered to any address we serve", p: "The whole lot, or one box. If your plans change, we tell you what that means for the delivery." },
      ],
    },
    {
      kind: "checklist",
      h2: "Before you store your home",
      intro: "A little preparation makes retrieval easier and keeps your things in better shape.",
      items: [
        "Photograph each large piece and note any existing marks, so the inventory starts accurate.",
        "Empty and dry appliances, and leave the doors slightly ajar.",
        "Keep passports, laptops, medication and anything irreplaceable with you, not in storage.",
        "Label boxes by room and contents so you can ask for exactly what you need.",
        "Do not store anything illegal, hazardous, perishable or flammable. Ask us if you are unsure about an item.",
      ],
    },
    {
      kind: "prose",
      h2: "Dubai residents and everyone else",
      paras: [
        "If you live in Dubai you also have same-day pickup on bookings confirmed in time, which is a Dubai service only. For everyone else in the UAE the booking is the same and the collection is arranged for a day that works for you. Business owners looking for space for stock or files should read [business storage across the UAE](/business-storage-uae).",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I store a whole home, or only a few boxes?",
      a: "Either. Some customers keep a handful of boxes for a summer, others store the contents of a villa. We size the space to what you actually have, and it can grow or shrink as your plans change.",
    },
    {
      q: "I live in Abu Dhabi. Can you collect from me?",
      a: "Yes. We collect from Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah and Fujairah as well as Dubai, and store everything at our facility in Dubai Investment Park.",
    },
    {
      q: "Can I store my motorbike or bicycle?",
      a: "Yes, indoors and covered. We store motorbikes and bicycles, not cars. Tell us the make and size when you ask for a quote. The [Dubai bike storage page](/personal-storage-dubai/motorbike-storage) has the detail.",
    },
    {
      q: "What can I not store?",
      a: "Anything illegal, hazardous, flammable or perishable, and anything that needs a licence to hold. If you are not sure about an item, ask us before you book.",
    },
    {
      q: "Is there a minimum period?",
      a: "No. Storage is billed monthly with no lock-in, so a short stay is a normal booking.",
    },
    {
      q: "Can I get one item back without emptying the unit?",
      a: "Yes. Everything is on a barcoded inventory, so we can find the item you ask for and deliver just that.",
    },
  ],
  cta: {
    h2: "Keeping your home's contents safe?",
    p: "Tell us your emirate, the rooms or the pieces, and how long you need, and we will confirm collection and send a written quote.",
  },
  siblings: [],
}

/* ============================== BUSINESS STORAGE ============================== */
export const UAE_BUSINESS_STORAGE: SiloPageContent = {
  silo: "s16",
  path: BUSINESS,
  crumb: "Business Storage UAE",
  navLabel: "Business storage in the UAE",
  navBlurb: "Stock, documents, equipment and fixtures for companies in any emirate.",
  title: "Business Storage UAE | Stock, Files & Equipment, Collected",
  description:
    "Business storage across the UAE for stock, archives, equipment and fixtures. We collect from your premises in any emirate and store at our Dubai facility.",
  keywords:
    "business storage uae, business storage in uae, commercial storage uae, office storage uae, document storage uae, stock storage uae, storage for companies uae, warehouse storage uae",
  ogTitle: "Business Storage UAE",
  h1: "Business Storage UAE: Stock, Files and Equipment, Collected From Your Premises",
  introH2: "Business storage across the UAE, in brief",
  areaServed: "United Arab Emirates",
  serviceType: "Business storage",
  schemaDescription:
    "Business storage for companies across the UAE: collection from your premises in any emirate, storage at our Dubai Investment Park facility, delivery back on request.",
  hero: [
    "Business storage in the UAE is different from household storage in one way that matters: the things being stored belong to a company, and somebody has to be able to answer for them. A shop clearing a stockroom, a firm archiving a decade of files, an exhibitor between events, a start-up between offices: all of them need to know what is held, where it is and how to get it back. This is the business side of our [self storage across the UAE](/self-storage-uae). The Dubai-specific version is [business storage in Dubai](/business-storage-dubai).",
    "We collect from your premises in any emirate, record everything on a barcoded inventory, and store it at our Dubai Investment Park facility. You are billed monthly on the space you use, with no lock-in.",
    "This page covers what companies usually store, how an account works, and what to ask before you move stock or files out of your own premises.",
  ],
  sections: [
    {
      kind: "table",
      h2: "What companies store with us",
      intro: "The space is the same; the handling differs by what is in it.",
      columns: ["Type", "Typical use", "Detail"],
      rows: [
        ["Documents and archives", "Records you must keep but do not need on your desk", "[Document storage](/business-storage-dubai/document-storage)"],
        ["Retail and online stock", "Seasonal lines, overflow and slow sellers", "[E-commerce storage](/business-storage-dubai/ecommerce-fulfilment)"],
        ["Pallets and cartons", "Bulk goods between a supplier and a customer", "[Warehouse storage](/business-storage-dubai/warehouse-storage)"],
        ["Office furniture and equipment", "A floor being refitted or an office being downsized", "[Business storage in Dubai](/business-storage-dubai)"],
        ["Events and exhibition materials", "Stands, signs and display units between shows", "[Business storage in Dubai](/business-storage-dubai)"],
      ],
      note: "Those pages are for Dubai. The service works the same way for companies in any emirate, with collection from your premises.",
    },
    {
      kind: "prose",
      h2: "A company outside Dubai",
      paras: [
        "Many companies that need space are not in Dubai: a trading firm in Sharjah, a showroom in Abu Dhabi, an engineering business in Ras Al Khaimah, an office in Al Ain. Renting a unit in your own emirate and driving to it is one answer. The other is not to have a unit at all: we collect, store and deliver back, and your team never needs to visit the facility.",
        "That also helps when the premises change. A company moving between emirates does not need to find storage at both ends; the stock or the files stay in one place while the office moves.",
      ],
    },
    {
      kind: "steps",
      h2: "How a business account runs",
      items: [
        { h: "Share what you hold", p: "The type of goods, volume, packaging and whether pallets or hand-loading are involved." },
        { h: "Agree handling", p: "Access to the premises, loading times, and anyone from your side who must be present." },
        { h: "We collect and record", p: "Each carton, pallet or item is barcoded and added to a written inventory you can ask for at any time." },
        { h: "Stored and monitored", p: "In our secure facility, billed monthly on the space used, with no lock-in." },
        { h: "Released on request", p: "One carton or a full pallet, delivered to the address you name, on the day you agree." },
      ],
    },
    {
      kind: "checklist",
      h2: "Before you move stock or files out",
      intro: "A company has obligations an individual does not. These points keep both sides clear.",
      items: [
        "Decide who at your company is authorised to request items back, and tell us in writing.",
        "Keep your own master list of what you store, and compare it with our inventory after collection.",
        "Mark confidential files clearly. If a record has a legal retention period, note it on the box.",
        "Tell us if anything is fragile, needs to stay upright or has a value that matters for cover.",
        "Ask for the terms in writing, including what happens if you want the space for less or more time.",
      ],
    },
    {
      kind: "prose",
      h2: "Not a company?",
      paras: [
        "If you are storing from a home, read [personal storage across the UAE](/personal-storage-uae). If your business is also moving, our [movers and packers in the UAE](/moving-storage-uae) page covers packing and moving as well as storage.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can you collect from my business outside Dubai?",
      a: "Yes. We collect from Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah and Fujairah, and store at our facility in Dubai Investment Park. Send the address and what you are moving, and we will confirm.",
    },
    {
      q: "Is there a minimum contract?",
      a: "No. Storage is billed monthly on the space you use, with no lock-in, so you can store for a project or for years.",
    },
    {
      q: "Can I get a single carton back?",
      a: "Yes. Everything is barcoded and on an inventory, so we can find one carton or one pallet and deliver only that.",
    },
    {
      q: "Do you store documents?",
      a: "Yes. Boxed files and archives are a common use. Label them, tell us about anything confidential, and note any legal retention period on the box. The [document storage page](/business-storage-dubai/document-storage) has the detail.",
    },
    {
      q: "Can several people at my company request items?",
      a: "Yes, as long as you tell us in writing who is authorised. We release items only on a request from those people.",
    },
    {
      q: "How do I get a quote?",
      a: "Use the [quote form](/get-quote) or call us. Give your emirate, the type and volume of what you store and the length of stay. We send a written, itemised quote.",
    },
  ],
  cta: {
    h2: "Storing for a company anywhere in the UAE?",
    p: "Tell us your emirate, what you store and in what volume, and we will confirm collection and send a written quote.",
  },
  siblings: [],
}

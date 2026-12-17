import type { Metadata } from "next"
import NearMeQuotePage, { type NearMeCity } from "@/components/landing/near-me-quote-page"

/** Google Ads landing page — "storage near me", Dubai. noindex (organic near-me intent is owned by /self-storage-dubai/local-self-storage). */
export const metadata: Metadata = {
  title: { absolute: "Storage Near Me in Dubai | Pickup From Your Door" },
  description: "Looking for storage near you in Dubai? We pick up from your door, store your things safely and deliver them back when you need them. Get a free quote.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://safestorage.ae/storage-near-me/dubai" },
}

const c: NearMeCity = {
  slug: "dubai",
  city: "Dubai",
  kicker: "Storage near you in Dubai",
  lede: "Skip the drive to a warehouse. We pick up from your door, store your belongings securely and deliver them back when you need them. No lock-in.",
  explainHead: "Storage near me, without the trip",
  explainIntro: "Most people searching for storage near them want the shortest hassle between their flat and a safe place for their things.",
  explain: [
    { h: "We come to you", p: "A crew wraps, carries and loads at your address, so you do not need a van, fuel or help." },
    { h: "Secure shared storage", p: "Your items are kept in our CCTV-monitored, access-controlled warehouse in Dubai." },
    { h: "Itemised and barcoded", p: "Every item is logged, so you can ask for one box instead of the whole load." },
    { h: "Month to month", p: "Store for a few weeks or many months with no long-term contract." },
    { h: "Collection and delivery", p: "Pick a date that suits you and your building. Transport is quoted before you book, and we deliver back to any address you choose." },
    { h: "Homes and businesses", p: "Furniture during a move or renovation, household boxes, or business stock and documents. We size the space from your list." },
  ],
  areasIntro: "Tell us your area and building when you request your quote — we plan the pickup around its access.",
  areas: [
    { name: "Dubai Marina", href: "/locations/dubai/dubai-marina" },
    { name: "JVC", href: "/locations/dubai/jumeirah-village-circle" },
    { name: "Al Barsha", href: "/locations/dubai/al-barsha" },
    { name: "Business Bay", href: "/locations/dubai/business-bay" },
    { name: "Downtown Dubai", href: "/locations/dubai/downtown-dubai" },
    { name: "Jumeirah", href: "/locations/dubai/jumeirah" },
    { name: "Al Quoz", href: "/locations/dubai/al-quoz" },
    { name: "Deira", href: "/locations/dubai/deira" },
    { name: "Bur Dubai", href: "/blog/storage-in-bur-dubai-pickup-access-and-how-it-works" },
    { name: "Al Nahda", href: "/blog/storage-in-al-nahda-dubai-pickup-and-how-it-works" },
    { name: "Mirdif", href: "/locations/dubai/mirdif" },
    { name: "Dubai Hills", href: "/locations/dubai/dubai-hills" },
    { name: "Arabian Ranches", href: "/locations/dubai/arabian-ranches" },
    { name: "Silicon Oasis", href: "/locations/dubai/dubai-silicon-oasis" },
  ],
  faqs: [
    { q: "Do you have a storage facility near me?", a: "We run warehouses in Dubai, Sharjah and Ajman and pick up from your address, so you do not need to drive to the facility. Tell us your area in the form and we confirm pickup when we call." },
    { q: "Is this a private storage unit?", a: "No. Your items are stored in secure shared warehouse space, itemised and barcoded, rather than in a locker or private unit of your own." },
    { q: "Is there a long-term contract?", a: "No. Storage is month to month, so you can extend, add items or collect everything back when it suits you." },
    { q: "How does pricing work?", a: "You pay only for the space your items use. Share what you are storing and we send a written, itemised quote after your call. There is no obligation to go ahead." },
    { q: "Can I get a single item back?", a: "Yes. Because everything is itemised and barcoded, you can ask for one box or one piece of furniture and we deliver it to your address on a date you choose." },
    { q: "What happens after I submit the form?", a: "A member of our team calls you, usually within about 15 minutes in business hours, to confirm what you are storing and access at your address. Then we send your quote." },
    { q: "Can you collect furniture from my apartment?", a: "Yes. A crew wraps, carries and loads your furniture at your address, including from apartments with service lifts. Tell us your building when you request the quote." },
    { q: "Can I arrange storage near Dubai Marina or Business Bay?", a: "Yes. We collect from Dubai Marina, Business Bay and across Dubai, then store in our warehouse. Add your building in the form and we confirm access and timing." },
    { q: "How do I arrange a collection?", a: "Send the form or call us. We confirm what you are storing, choose a date that suits you, and the crew arrives with wrapping materials." },
    { q: "Which areas of Dubai do you cover?", a: "We pick up across Dubai. Add your area and building in the form and we confirm access and timing when we call." },
  ],
}

export default function Page() {
  return <NearMeQuotePage c={c} />
}

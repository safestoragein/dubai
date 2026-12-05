import type { Metadata } from "next"
import NearMeQuotePage, { type NearMeCity } from "@/components/landing/near-me-quote-page"

/** Google Ads landing page — "storage near me", Abu Dhabi. noindex (organic near-me intent is owned by /self-storage-dubai/local-self-storage). */
export const metadata: Metadata = {
  title: { absolute: "Storage Near Me in Abu Dhabi | Pickup From Your Door | SafeStorage" },
  description: "Need storage in Abu Dhabi? We pick up from your door, store your things securely and deliver them back when you need them. Get a free quote.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://safestorage.ae/storage-near-me/abu-dhabi" },
}

const c: NearMeCity = {
  slug: "abu-dhabi",
  city: "Abu Dhabi",
  kicker: "Storage near you in Abu Dhabi",
  lede: "No warehouse trip needed. We pick up from your Abu Dhabi address, store your belongings securely at our facility and deliver them back when you need them.",
  explainHead: "Storage near me, without the trip",
  explainIntro: "Abu Dhabi is a pickup service: we collect from your address and store at our nearest facility, so you never drive to a warehouse.",
  explain: [
    { h: "We come to you", p: "A crew wraps, carries and loads at your building in Abu Dhabi." },
    { h: "Stored at our facility", p: "Your items are taken to our CCTV-monitored, access-controlled facility." },
    { h: "Itemised and barcoded", p: "Every item is logged, so you can ask for one box instead of the whole load." },
    { h: "Delivered back", p: "Need something? We bring it back to your Abu Dhabi address on a date you choose." },
  ],
  areasIntro: "Tell us your area and building when you request your quote — we plan the pickup around its access.",
  areas: [
    { name: "Al Reem Island", href: "/locations/abu-dhabi/al-reem-island" },
    { name: "Yas Island", href: "/locations/abu-dhabi/yas-island" },
    { name: "Al Raha", href: "/locations/abu-dhabi/al-raha" },
    { name: "Al Khalidiyah", href: "/locations/abu-dhabi/al-khalidiyah" },
    { name: "Al Mushrif", href: "/locations/abu-dhabi/al-mushrif" },
    { name: "Al Bateen", href: "/locations/abu-dhabi/al-bateen" },
    { name: "Corniche", href: "/blog/storage-near-abu-dhabi-corniche-pickup-and-how-it-works" },
    { name: "Mussafah", href: "/locations/abu-dhabi/mussafah" },
    { name: "Saadiyat Island", href: "/locations/abu-dhabi/saadiyat-island" },
    { name: "Khalifa City", href: "/locations/abu-dhabi/khalifa-city" },
  ],
  faqs: [
    { q: "Do you have a storage facility in Abu Dhabi?", a: "Abu Dhabi is a pickup service: we collect from your address and store your items at our nearest facility, so you never drive to a warehouse." },
    { q: "Is this a private storage unit?", a: "No. Your items are stored in secure shared warehouse space, itemised and barcoded, rather than in a locker or private unit of your own." },
    { q: "Is there a long-term contract?", a: "No. Storage is month to month, so you can extend, add items or collect everything back when it suits you." },
    { q: "How does pricing work?", a: "You pay only for the space your items use. Share what you are storing and we send a written, itemised quote after your call. There is no obligation to go ahead." },
    { q: "Can I get a single item back?", a: "Yes. Because everything is itemised and barcoded, you can ask for one box or one piece of furniture and we deliver it to your address on a date you choose." },
    { q: "What happens after I submit the form?", a: "A member of our team calls you, usually within about 15 minutes in business hours, to confirm what you are storing and access at your address. Then we send your quote." },
    { q: "Which areas of Abu Dhabi do you cover?", a: "Add your area and building in the form and we confirm pickup access and timing when we call." },
  ],
}

export default function Page() {
  return <NearMeQuotePage c={c} />
}

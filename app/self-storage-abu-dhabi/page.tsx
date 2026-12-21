import type { Metadata } from "next"
import LandingSiloPage from "@/components/silo/landing-silo-page"
import { metadataFor } from "@/lib/silo/registry"
import { AD_STORAGE_HUB } from "@/lib/silo/city-abu-dhabi"

export const metadata: Metadata = metadataFor(AD_STORAGE_HUB)

// Carried over from blog posts merged into this page (Dec 2026).
const MERGED_FAQ = {
  q: "What size storage do I need in Abu Dhabi?",
  a: "You do not have to choose a unit size. We collect from your door in Abu Dhabi, measure what your items occupy and bill that space, so it changes if you add or remove things.",
}

export default function Page() {
  return <LandingSiloPage content={{ ...AD_STORAGE_HUB, faqs: [MERGED_FAQ, ...(AD_STORAGE_HUB.faqs ?? [])] }} hub quoteForm quoteExtras emirate="Abu Dhabi" />
}

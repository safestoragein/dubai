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

const MERGED_SECTION = {
  kind: "checklist" as const,
  h2: "How to choose a storage provider in Abu Dhabi",
  items: [
    "Ask where your goods will actually be stored. Ours go to a warehouse outside Abu Dhabi, not to a unit in the city.",
    "Ask for transport as its own figure, so the monthly storage cost is clear.",
    "Check that you get an itemised inventory at collection.",
    "Ask how much notice you need to give to get one item, or everything, back.",
    "Check whether there is a lock-in period before you agree.",
  ],
}

export default function Page() {
  return <LandingSiloPage content={{ ...AD_STORAGE_HUB, sections: [...AD_STORAGE_HUB.sections, MERGED_SECTION], faqs: [MERGED_FAQ, ...(AD_STORAGE_HUB.faqs ?? [])] }} hub quoteForm quoteExtras emirate="Abu Dhabi" />
}

import type { Metadata } from "next"
import ArMoversPageView from "@/components/ar/ar-movers-page"
import { arMoversMetadata } from "@/lib/ar/movers-meta"
import { AR_STORAGE_PAGES } from "@/lib/ar/storage-pages"

const page = AR_STORAGE_PAGES.find((p) => p.path === "/ar/self-storage-dubai")!

export const metadata: Metadata = arMoversMetadata(page)

export default function Page() {
  return <ArMoversPageView page={page} storage />
}

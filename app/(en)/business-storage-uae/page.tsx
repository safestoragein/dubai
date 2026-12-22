import type { Metadata } from "next"
import LandingSiloPage from "@/components/silo/landing-silo-page"
import { UAE_BUSINESS_STORAGE, uaeMetadata } from "@/lib/silo/uae-services"

export const metadata: Metadata = uaeMetadata(UAE_BUSINESS_STORAGE)

export default function Page() {
  return <LandingSiloPage content={UAE_BUSINESS_STORAGE} hub quoteForm />
}

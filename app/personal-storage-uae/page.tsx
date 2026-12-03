import type { Metadata } from "next"
import LandingSiloPage from "@/components/silo/landing-silo-page"
import { UAE_PERSONAL_STORAGE, uaeMetadata } from "@/lib/silo/uae-services"

export const metadata: Metadata = uaeMetadata(UAE_PERSONAL_STORAGE)

export default function Page() {
  return <LandingSiloPage content={UAE_PERSONAL_STORAGE} hub quoteForm />
}

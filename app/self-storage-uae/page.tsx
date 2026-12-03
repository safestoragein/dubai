import type { Metadata } from "next"
import LandingSiloPage from "@/components/silo/landing-silo-page"
import { UAE_SELF_STORAGE, uaeMetadata } from "@/lib/silo/uae-services"

export const metadata: Metadata = uaeMetadata(UAE_SELF_STORAGE)

export default function Page() {
  return <LandingSiloPage content={UAE_SELF_STORAGE} hub quoteForm />
}

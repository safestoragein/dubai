import type { Metadata } from "next"
import SchemaScript from "@/components/schema-script"
import LandingSiloPage from "@/components/silo/landing-silo-page"
import { PAGE_BY_PATH, metadataFor } from "@/lib/silo/registry"

// Head-term page for "movers abu dhabi". Copy lives in lib/silo/silo6-head.ts; this route exists
// because the URL sits outside the /moving-storage-abu-dhabi/ prefix the [page] segment serves.
const content = PAGE_BY_PATH["/movers-abu-dhabi"]

export const metadata: Metadata = metadataFor(content)

// The one business address is the Dubai warehouse; Abu Dhabi is an area served.
const movingCompanySchema = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": "https://safestorage.ae/movers-abu-dhabi#movingcompany",
  name: "SafeStorage Movers — Abu Dhabi",
  url: "https://safestorage.ae/movers-abu-dhabi",
  telephone: "+971505773388",
  image: "https://safestorage.ae/og-cover-2026.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Building 23, Warehouse 5, DIP-1",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: [
    { "@type": "City", name: "Abu Dhabi" },
    { "@type": "City", name: "Dubai" },
  ],
}

export default function Page() {
  return (
    <>
      <SchemaScript schema={movingCompanySchema} />
      <LandingSiloPage content={content} />
    </>
  )
}

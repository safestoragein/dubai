import type React from "react"
import type { Metadata } from "next"
import RootShell from "@/components/root-shell"
import { metadata as rootMetadata } from "@/lib/root-metadata"

export { viewport } from "@/lib/root-metadata"

export const metadata: Metadata = {
  ...rootMetadata,
  // Every /ar page is Arabic; declaring it once here means each page only has
  // to supply its own title/description.
  openGraph: { locale: "ar_AE" },
}

// A root layout of its own, so the server sends <html lang="ar" dir="rtl">.
export default function ArabicLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <RootShell lang="ar">
      <div dir="rtl">{children}</div>
    </RootShell>
  )
}

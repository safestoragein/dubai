import type React from "react"
import RootShell from "@/components/root-shell"

export { metadata, viewport } from "@/lib/root-metadata"

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell>{children}</RootShell>
}

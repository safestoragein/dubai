import RootShell from "@/components/root-shell"

export { viewport } from "@/lib/root-metadata"
export const metadata = { title: "404: This page could not be found.", robots: { index: false } }

export default function GlobalNotFound() {
  return (
    <RootShell>
      <div style={{ padding: "120px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, fontWeight: 600 }}>404</h1>
        <p>This page could not be found.</p>
      </div>
    </RootShell>
  )
}

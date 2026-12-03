import type { Metadata } from "next"
import { notFound } from "next/navigation"
import SiloPage from "@/components/silo/silo-page"
import LandingSiloPage from "@/components/silo/landing-silo-page"
import { PAGE_BY_PATH, dynamicSlugsFor, metadataFor } from "@/lib/silo/registry"
import { SILOS } from "@/lib/silo/silos"
import SchemaScript from "@/components/schema-script"
import { getSeoOverride, withSeoMetadata } from "@/lib/seo-override"
import { SeoExtraSections, SeoIntro } from "@/components/seo-extras"

/*
 * Guides — one dynamic segment for every data-driven child of this silo.
 *
 * WHY A DYNAMIC SEGMENT AND NOT ONE FILE PER PAGE
 * -----------------------------------------------
 * The copy lives in lib/silo/*.ts, and the internal-link rules from §8 of the
 * silo plan are enforced against that data at build time. Route files here
 * would only be a place for those rules to be forgotten one page at a time.
 *
 * generateStaticParams prerenders each page at build time, so these are static
 * HTML exactly like the hand-written siblings. dynamicParams = false makes an
 * unknown slug a real 404 rather than a rendered page.
 *
 * The hand-written pages in this directory are STATIC sibling routes. Next
 * gives a static segment precedence over a dynamic one, so they win — and
 * dynamicSlugsFor() excludes them from the prerender list so the same URL is
 * never built twice.
 */

/* Guides redesigned in the homepage design; the rest still use the older renderer. */
const REDESIGNED = new Set([
  "best-storage-companies-dubai",
  "how-much-does-storage-cost-in-dubai",
  "storage-packing-checklist",
  "dubai-tenancy-and-moving-calendar",
  "best-storage-companies-uae",
])

export const dynamicParams = false
// Per-field overrides (modules/seo_pages) are read at render; ISR so a missed
// feed read self-heals within the hour. Every field falls back to lib/silo copy.
export const revalidate = 3600

export function generateStaticParams() {
  return dynamicSlugsFor("guides")
}

function contentFor(slug: string) {
  return PAGE_BY_PATH[`${SILOS["guides"].hub}/${slug}`]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>
}): Promise<Metadata> {
  const { page } = await params
  const content = contentFor(page)
  return content ? withSeoMetadata(metadataFor(content), await getSeoOverride(content.path)) : {}
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params
  const content = contentFor(page)
  if (!content) notFound()
  const o = await getSeoOverride(content.path)
  // h1 and faqs are fields of the silo content itself, so overriding them here
  // also moves the page's own FAQPage / headline schema with them.
  const merged = {
    ...content,
    ...(o?.h1 ? { h1: o.h1 } : {}),
    ...(o?.faqs ? { faqs: o.faqs } : {}),
  }
  return (
    <>
      {o?.schema_jsonld ? <SchemaScript schema={o.schema_jsonld} /> : null}
      {REDESIGNED.has(page) ? <LandingSiloPage content={merged} /> : <SiloPage content={merged} />}
      <SeoIntro override={o} />
      <SeoExtraSections override={o} />
    </>
  )
}

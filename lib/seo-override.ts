// Per-field SEO overrides for the hand-written service pages.
//
// WHERE THE DATA LIVES. The safestorage.in back office owns `seo_page_version`
// (modules/seo_pages). This site only READS the live rows, through the public
// feed https://safestorage.in/back/seo_pages/feed, which never returns drafts.
//
// FALLBACK IS THE RULE. Every field is optional. A field that is empty, missing
// or invalid means "use the text hard-coded in the page" -- so an unreachable
// feed, an empty table or a half-filled row can never blank a page. Nothing in
// here throws.
//
// WHY node:https AND NOT fetch(): the same reason as lib/blog-feed.ts. fetch()
// inside a statically rendered page is tracked by Next; an uncached one flips
// the route to dynamic. The memo below IS the cache, so Next must not see it.
// The memo lives on globalThis so invalidateSeoOverrides() from the revalidate
// route is seen by every page bundle.
import "server-only"
import https from "node:https"
import type { Metadata } from "next"

const FEED = "https://safestorage.in/back/seo_pages/feed"
const TTL_MS = 5 * 60 * 1000
const TIMEOUT_MS = 8_000

export interface SeoSection { h2: string; html: string }
export interface SeoFaq { q: string; a: string }
export interface SeoOverride {
  path: string
  title_tag?: string
  meta_description?: string
  h1?: string
  intro_html?: string
  extra_sections?: SeoSection[]
  faqs?: SeoFaq[]
  schema_jsonld?: object[]
}

interface State {
  cached: { at: number; byPath: Map<string, SeoOverride> } | null
  inFlight: Promise<Map<string, SeoOverride>> | null
  generation: number
}
const KEY = Symbol.for("safestorage.seoOverrideState")
const store = globalThis as unknown as Record<symbol, State | undefined>
const state: State = store[KEY] ?? (store[KEY] = { cached: null, inFlight: null, generation: 0 })

const str = (v: unknown): string | undefined =>
  typeof v === "string" && v.trim() !== "" ? v.trim() : undefined

// A row is JSON from a database written by an API. Trust none of it: keep only
// well-formed pieces and drop the rest, so a bad row degrades to the fallback.
function clean(row: any): SeoOverride | null {
  const path = str(row?.path)
  if (!path) return null
  const sections = Array.isArray(row.extra_sections)
    ? row.extra_sections
        .map((x: any) => ({ h2: str(x?.h2), html: str(x?.html) }))
        .filter((x: any) => x.h2 && x.html)
    : []
  const faqs = Array.isArray(row.faqs)
    ? row.faqs.map((x: any) => ({ q: str(x?.q), a: str(x?.a) })).filter((x: any) => x.q && x.a)
    : []
  const schema = Array.isArray(row.schema_jsonld)
    ? row.schema_jsonld.filter((x: unknown) => x && typeof x === "object")
    : []
  return {
    path,
    title_tag: str(row.title_tag),
    meta_description: str(row.meta_description),
    h1: str(row.h1),
    intro_html: str(row.intro_html),
    extra_sections: sections.length ? sections : undefined,
    faqs: faqs.length ? faqs : undefined,
    schema_jsonld: schema.length ? schema : undefined,
  }
}

function load(): Promise<Map<string, SeoOverride>> {
  return new Promise((resolve) => {
    // Never reject: the caller's whole contract is "fall back".
    let settled = false
    const done = (m: Map<string, SeoOverride>) => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      resolve(m)
    }
    const req = https.get(FEED, { headers: { accept: "application/json" } }, (res) => {
      if ((res.statusCode ?? 0) < 200 || (res.statusCode ?? 0) >= 300) {
        res.resume()
        return done(new Map())
      }
      const chunks: Buffer[] = []
      res.on("data", (c: Buffer) => chunks.push(c))
      res.on("end", () => {
        try {
          const body = JSON.parse(Buffer.concat(chunks).toString("utf8"))
          const rows = Array.isArray(body) ? body : Array.isArray(body?.pages) ? body.pages : []
          const m = new Map<string, SeoOverride>()
          for (const r of rows) {
            const o = clean(r)
            if (o) m.set(o.path, o)
          }
          done(m)
        } catch {
          done(new Map())
        }
      })
      res.on("error", () => done(new Map()))
    })
    const timer = setTimeout(() => req.destroy(), TIMEOUT_MS)
    req.on("error", () => done(new Map()))
  })
}

async function all(): Promise<Map<string, SeoOverride>> {
  if (state.cached && Date.now() - state.cached.at < TTL_MS) return state.cached.byPath
  if (!state.inFlight) {
    const gen = state.generation
    state.inFlight = load()
      .then((m) => {
        // Only memoise if no invalidation arrived while this was in flight, and
        // never memoise an EMPTY result: that is indistinguishable from a failed
        // fetch and would pin "no overrides" for a full TTL.
        if (gen === state.generation && m.size > 0) state.cached = { at: Date.now(), byPath: m }
        return m
      })
      .finally(() => { state.inFlight = null })
  }
  return state.inFlight
}

/** The live override for a page path ("/" for the homepage), or null. */
export async function getSeoOverride(path: string): Promise<SeoOverride | null> {
  try {
    return (await all()).get(path) ?? null
  } catch {
    return null
  }
}

/** Drop the memo. Called by /api/revalidate-seo right after a publish. */
export function invalidateSeoOverrides(): void {
  state.generation++
  state.cached = null
}

/** Merge title/description over a page's static metadata. */
export function withSeoMetadata(base: Metadata, o: SeoOverride | null): Metadata {
  if (!o || (!o.title_tag && !o.meta_description)) return base
  const title = o.title_tag ?? (typeof base.title === "object" && base.title && "absolute" in base.title ? base.title.absolute : undefined)
  return {
    ...base,
    ...(o.title_tag ? { title: { absolute: o.title_tag } } : {}),
    ...(o.meta_description ? { description: o.meta_description } : {}),
    openGraph: {
      ...(base.openGraph ?? {}),
      ...(title ? { title } : {}),
      ...(o.meta_description ? { description: o.meta_description } : {}),
    },
  }
}

/** FAQ list: the override replaces the page's list when set. */
export function seoFaqs<T extends { q: string; a: string }>(o: SeoOverride | null, fallback: T[]): { q: string; a: string }[] | T[] {
  return o?.faqs ?? fallback
}

/**
 * The JSON-LD list for a page: its own blocks, with the static FAQPage swapped
 * for one built from the override FAQs (Google requires FAQPage markup to match
 * what the visitor sees, and the page now shows the override list), plus any
 * extra blocks the override carries. Returns `base` untouched when there is no
 * override.
 */
export function schemasWithOverride(base: object[], o: SeoOverride | null): object[] {
  if (!o) return base
  let out = base
  if (o.faqs) {
    out = out.filter((x: any) => x?.["@type"] !== "FAQPage")
    out = [...out, faqPageSchema(o.faqs.slice(0, 5))]
  }
  if (o.schema_jsonld) out = [...out, ...o.schema_jsonld]
  return out
}

/** A FAQPage JSON-LD block for a list of Q&As (kept in step with what is on the page). */
export function faqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

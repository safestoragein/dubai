import { AR_MOVERS_PAGES } from "@/lib/ar/movers-pages"
import { AR_STORAGE_PAGES } from "@/lib/ar/storage-pages"
import type { Metadata } from "next"
import type { SiloKey, SiloPageContent } from "./types"
import { SILOS } from "./silos"
import { SILO1_PAGES } from "./silo1"
import { SILO2_PAGES } from "./silo2"
import { SILO3_PAGES } from "./silo3"
import { SILO5_PAGES } from "./silo5"
import { SILO5_MOVERS_PAGES } from "./silo5-movers"
import { SILO5_HEAD_PAGES } from "./silo5-head"
import { SILO6_HEAD_PAGES } from "./silo6-head"
import { SILO5_AREA_PAGES } from "./silo5-areas"
import { SILO6_PAGES } from "./silo6"
import { SILO5_GAP_PAGES } from "./silo5-gaps"
import { SILO5_AREA2_PAGES } from "./silo5-areas2"
import { SILO8_PAGES } from "./silo-regions"
import { GUIDE_PAGES } from "./guides"
import { AD_STORAGE_PAGES } from "./city-abu-dhabi"
import { SHARJAH_STORAGE_PAGES } from "./city-sharjah"
import { AJMAN_STORAGE_PAGES } from "./city-ajman"
import { linksIn } from "@/components/silo/rich-text"

/**
 * Every data-driven silo page on the site, in one list.
 *
 * The registry is what makes the linking rules enforceable rather than
 * aspirational: sibling blocks, hub grids and the sitemap all read from here,
 * so a page cannot exist without being linked, and a link cannot point at a
 * page that does not exist. `assertSiloIntegrity()` below runs at import time
 * in development and fails the build on either.
 */
export const SILO_PAGES: SiloPageContent[] = [
  ...SILO1_PAGES,
  ...SILO2_PAGES,
  ...SILO3_PAGES,
  ...SILO5_PAGES,
  ...SILO5_MOVERS_PAGES,
  ...SILO5_HEAD_PAGES,
  ...SILO6_HEAD_PAGES,
  ...SILO5_AREA_PAGES,
  ...SILO5_GAP_PAGES,
  ...SILO5_AREA2_PAGES,
  ...SILO6_PAGES,
  ...SILO8_PAGES,
  ...AD_STORAGE_PAGES,
  ...SHARJAH_STORAGE_PAGES,
  ...AJMAN_STORAGE_PAGES,
  ...GUIDE_PAGES,
]

export const PAGE_BY_PATH: Record<string, SiloPageContent> = Object.fromEntries(
  SILO_PAGES.map((p) => [p.path, p]),
)

/** Questions carried over from blog posts that were merged into these pages (Dec 2026). */
const MERGED_FAQS: Record<string, { q: string; a: string }> = {
  "/personal-storage-dubai/luggage-storage": {
    "q": "Do you have short-term luggage storage lockers in Dubai?",
    "a": "We do not run walk-in or self-service lockers. We collect your suitcases from your hotel or home, store them indoors and deliver them back when you ask, which suits a longer stopover or a gap between homes."
  },
  "/self-storage-dubai/storage-space-for-rent": {
    "q": "How do I rent storage space in Dubai?",
    "a": "Send us a bedroom count or a photo of what needs storing. We give you the monthly storage figure and the transport figure, then collect, measure and rack your items. There is no lease to sign."
  },
  "/personal-storage-abu-dhabi": {
    "q": "Can you store a bike or bicycle from Abu Dhabi?",
    "a": "Yes. We collect cars, motorbikes and bicycles in Abu Dhabi and return them when you ask."
  }
}
for (const [path, faq] of Object.entries(MERGED_FAQS)) {
  const page = PAGE_BY_PATH[path]
  if (page) page.faqs = [faq, ...(page.faqs ?? [])]
}

/** Sections carried over from the same merged posts. */
const MERGED_SECTIONS: Record<string, SiloPageContent["sections"][number]> = {
  "/self-storage-dubai/storage-space-for-rent": {
    "kind": "checklist",
    "h2": "Tips for renting storage space the first time",
    "items": [
      "List the large items first. Sofas, beds, wardrobes and appliances decide most of the space.",
      "Ask for the monthly storage figure and the transport figure separately, so you can compare like with like.",
      "Say how long you expect to stay, even roughly, and tell us if that changes.",
      "Label cartons and mention anything fragile before the crew arrives.",
      "Check [what cannot be stored](/self-storage-dubai/prohibited-items) before you pack."
    ]
  },
  "/personal-storage-abu-dhabi": {
    "kind": "checklist",
    "h2": "Storing a bike or bicycle from Abu Dhabi",
    "items": [
      "Tell us the make and size, and whether it has a lithium battery, when you ask for the quote.",
      "Clean and dry it before collection, so dust and moisture are not stored with it.",
      "Photograph any existing marks, and check them against the inventory you sign.",
      "Keep the registration papers and spare key with you.",
      "See [motorbike and bike storage](/personal-storage-dubai/motorbike-storage) for how batteries are handled."
    ]
  },
  "/personal-storage-dubai/luggage-storage": {
    "kind": "checklist",
    "h2": "Before your bags are collected",
    "items": [
      "Lock each bag and put your name and phone number on a tag.",
      "Count the bags and take a photo of each one.",
      "Take out passports, cash, medicines and anything you may need in a hurry.",
      "Leave out food, liquids and anything on the [prohibited list](/self-storage-dubai/prohibited-items).",
      "If you know your return date and address, tell us when you book."
    ]
  }
}
for (const [path, section] of Object.entries(MERGED_SECTIONS)) {
  const page = PAGE_BY_PATH[path]
  if (page) page.sections = [...page.sections, section]
}

/** The data-driven children of one silo, in registry order. */
export function pagesInSilo(silo: SiloKey): SiloPageContent[] {
  return SILO_PAGES.filter((p) => p.silo === silo)
}

/**
 * Pages that ALREADY have a hand-written route file and so must not be
 * prerendered by a dynamic [page] segment as well.
 *
 * Next gives a static segment precedence over a dynamic sibling, so these would
 * still render their own file — but returning them from generateStaticParams
 * makes the build prerender the same URL twice, which is a real conflict rather
 * than a warning. Keep this list in step with the app/ directory.
 */
export const HAND_WRITTEN: Record<string, { silo: SiloKey; label: string; blurb: string }> = {
  // ---- Silo 1 ------------------------------------------------------------
  "/self-storage-dubai/local-self-storage": {
    silo: "s1",
    label: "Local self storage",
    blurb: "Collection and storage for your specific Dubai community.",
  },
  "/self-storage-dubai/prices": {
    silo: "s1",
    label: "Storage prices",
    blurb: "What a studio, 1BHK, 2BHK and villa actually cost per month.",
  },
  "/self-storage-dubai/short-term": {
    silo: "s1",
    label: "Short term storage",
    blurb: "Two weeks to three months, for the gap between Ejari leases.",
  },
  "/self-storage-dubai/storage-units": {
    silo: "s1",
    label: "Storage units",
    blurb: "How our units work and what they hold.",
  },
  "/self-storage-dubai/unit-sizes": {
    silo: "s1",
    label: "Unit sizes",
    blurb: "Square footage by home size, with what fits in each.",
  },
  "/self-storage-dubai/prohibited-items": {
    silo: "s1",
    label: "What you can and cannot store",
    blurb: "The short list of what cannot go into storage, and why.",
  },

  // ---- Silo 2 (moved from flat root URLs) ---------------------------------
  "/personal-storage-dubai/furniture-storage": {
    silo: "s2",
    label: "Furniture storage",
    blurb: "Sofas, beds and wardrobes wrapped at your door.",
  },
  "/personal-storage-dubai/car-storage": {
    silo: "s2",
    label: "Car storage",
    blurb: "Indoor vehicle storage while you are out of the country.",
  },
  "/personal-storage-dubai/student-storage": {
    silo: "s2",
    label: "Student storage",
    blurb: "Summer storage collected from university residences.",
  },
  "/personal-storage-dubai/expat-storage": {
    silo: "s2",
    label: "Expat storage",
    blurb: "Leaving the UAE without selling everything in a fortnight.",
  },
  "/personal-storage-dubai/electronics-storage": {
    silo: "s2",
    label: "Electronics storage",
    blurb: "TVs, computers and appliances prepared for this climate.",
  },

  // ---- Silo 3 (moved from flat root URLs) ---------------------------------
  "/business-storage-dubai/warehouse-storage": {
    silo: "s3",
    label: "Warehouse storage",
    blurb: "Warehouse space without the lease or the fit-out.",
  },
  "/business-storage-dubai/document-storage": {
    silo: "s3",
    label: "Document storage",
    blurb: "Business records held offsite and retrieved on notice.",
  },
  "/business-storage-dubai/ecommerce-fulfilment": {
    silo: "s3",
    label: "E-commerce storage",
    blurb: "Stock received, held and released for online sellers.",
  },

  // ---- Silo 5 (moved from a flat root URL) --------------------------------
  "/moving-storage-dubai/international-relocation": {
    silo: "s5",
    label: "International relocation",
    blurb: "Storage around a container date, before or instead of shipping.",
  },

  // ---- Silo 8 hub: registered so its children can list it as a sibling ------
  "/moving-storage-sharjah": {
    silo: "s8",
    label: "All Sharjah movers",
    blurb: "Packing, moving and storage across Sharjah.",
  },

  // ---- City storage hubs (hub mode; hand-written route files) -----------------
  "/self-storage-abu-dhabi": {
    silo: "s13",
    label: "Self storage Abu Dhabi",
    blurb: "Self storage in Abu Dhabi: how it works and what it holds.",
  },
  "/self-storage-sharjah": {
    silo: "s14",
    label: "Self storage Sharjah",
    blurb: "Self storage in Sharjah: how it works and what it holds.",
  },
  "/self-storage-ajman": {
    silo: "s15",
    label: "Self storage Ajman",
    blurb: "Self storage in Ajman: how it works and what it holds.",
  },

  // ---- Guides (moved, with the dated slugs dropped) ------------------------
  "/guides/dubai-cost-of-living": {
    silo: "guides",
    label: "Dubai cost of living",
    blurb: "What living here actually costs, line by line.",
  },
  "/guides/moving-to-dubai": {
    silo: "guides",
    label: "Moving to Dubai",
    blurb: "The arrival sequence, from visa to Ejari to furniture.",
  },
  "/guides/starting-a-business-in-dubai": {
    silo: "guides",
    label: "Starting a business in Dubai",
    blurb: "Licences, free zones and premises, explained.",
  },
  "/guides/best-places-to-live-dubai": {
    silo: "guides",
    label: "Best places to live in Dubai",
    blurb: "Communities compared on rent, commute and character.",
  },
  "/guides/dubai-shopping-guide": {
    silo: "guides",
    label: "Dubai shopping guide",
    blurb: "Where to buy furniture and household goods here.",
  },
}

export const HAND_WRITTEN_PATHS = new Set(Object.keys(HAND_WRITTEN))

/** Slugs a dynamic [page] segment under `hub` should prerender. */
export function dynamicSlugsFor(silo: SiloKey): { page: string }[] {
  const hub = SILOS[silo].hub
  return pagesInSilo(silo)
    .filter((p) => !HAND_WRITTEN_PATHS.has(p.path) && p.path.startsWith(`${hub}/`))
    .map((p) => ({ page: p.path.slice(hub.length + 1) }))
}

/**
 * Label + blurb for a sibling or hub link. Resolves data-driven pages first,
 * then the hand-written route files — a Silo 1 page must be able to link to
 * /self-storage-dubai/prices, which has its own .tsx and is not in SILO_PAGES.
 */
export function navFor(path: string): { href: string; label: string; blurb: string } | null {
  const p = PAGE_BY_PATH[path]
  if (p) return { href: p.path, label: p.navLabel, blurb: p.navBlurb }
  const h = HAND_WRITTEN[path]
  if (h) return { href: path, label: h.label, blurb: h.blurb }
  return null
}

/** The silo a path belongs to, whether it is data-driven or hand-written. */
export function siloOf(path: string): SiloKey | null {
  return PAGE_BY_PATH[path]?.silo ?? HAND_WRITTEN[path]?.silo ?? null
}

const SITE = "https://safestorage.ae"

/** Next metadata for a silo page. Canonical is always the silo path. */
const AR_TWIN: Record<string, string> = Object.fromEntries(
  [...AR_MOVERS_PAGES, ...AR_STORAGE_PAGES].filter((p) => p.enPath).map((p) => [p.enPath as string, p.path]),
)

export function metadataFor(content: SiloPageContent): Metadata {
  const url = `${SITE}${content.path}`
  return {
    title: { absolute: content.title },
    description: content.description,
    keywords: content.keywords,
    openGraph: {
      title: content.ogTitle ?? content.title,
      description: content.ogDescription ?? content.description,
      images: [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage Dubai" }],
      url,
      siteName: "SafeStorage Dubai",
      locale: "en_AE",
      type: "website",
    },
    alternates: {
      canonical: url,
      // Reciprocal hreflang for hubs that have an Arabic twin (lib/ar/movers-pages.ts);
      // Google ignores the ar→en link unless the English page points back.
      ...(AR_TWIN[content.path]
        ? { languages: { "en-AE": url, "ar-AE": `${SITE}${AR_TWIN[content.path]}`, "x-default": url } }
        : {}),
    },
  }
}

/* -------------------------------------------------------------------------- */

/**
 * Build-time enforcement of §8 of the silo plan. Throwing here is deliberate:
 * a warning in a build log is a warning nobody reads.
 *
 *   Rule 1 — every child links UP to its own hub, in the first paragraph.
 *   Rule 2 — three to five sibling links, and they must resolve.
 *   Rule 3 — no body link into another silo's CHILD. Hubs are the connectors.
 */
export function assertSiloIntegrity(): string[] {
  const errors: string[] = []
  const hubs = new Set(Object.values(SILOS).map((s) => s.hub))

  for (const page of SILO_PAGES) {
    const silo = SILOS[page.silo]

    // Rule 1 — up-link in the first hero paragraph.
    if (!linksIn(page.hero[0] ?? "").includes(silo.hub)) {
      errors.push(`${page.path}: first hero paragraph does not link up to ${silo.hub}`)
    }

    // Rule 2 — sibling count and resolution.
    if (page.siblings.length < 3 || page.siblings.length > 5) {
      errors.push(`${page.path}: ${page.siblings.length} siblings, must be 3–5`)
    }
    for (const s of page.siblings) {
      const sSilo = siloOf(s)
      if (!sSilo) errors.push(`${page.path}: sibling ${s} does not exist`)
      else if (sSilo !== page.silo) errors.push(`${page.path}: sibling ${s} is in another silo`)
      if (s === page.path) errors.push(`${page.path}: lists itself as a sibling`)
    }

    // Rule 3 — body links may not reach into another silo's children.
    const body = [
      ...page.hero,
      ...page.sections.flatMap((s) => {
        switch (s.kind) {
          case "prose":
            return s.paras
          case "table":
            return [s.intro ?? "", s.note ?? "", ...s.rows.flat()]
          case "steps":
          case "cards":
            return [s.intro ?? "", ...s.items.map((i) => i.p)]
          case "checklist":
            return [s.intro ?? "", s.note ?? "", ...s.items]
        }
      }),
    ]
    for (const href of body.flatMap(linksIn)) {
      if (hubs.has(href) || href === "/get-quote" || href === "/contact" || href === "/faq") continue
      if (href.startsWith("/locations")) continue // Exception B — coverage links
      if (href === "/self-storage-dubai/local-self-storage") continue // Exception A
      const target = siloOf(href)
      if (!target) continue // a trust page, the quote form, or the blog
      if (target !== page.silo) {
        errors.push(`${page.path}: body links across silos to ${href}`)
      }
    }
  }

  return errors
}

if (process.env.NODE_ENV !== "production") {
  const errors = assertSiloIntegrity()
  if (errors.length) {
    throw new Error(`Silo integrity failed:\n  ${errors.join("\n  ")}`)
  }
}

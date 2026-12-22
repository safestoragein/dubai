import { AR_EMIRATES, englishCounterpart } from "@/lib/ar/registry"
import { AR_MOVERS_PAGES } from "@/lib/ar/movers-pages"
import { AR_STORAGE_PAGES } from "@/lib/ar/storage-pages"
import { isNoindexAreaPath } from "@/lib/areas/noindex"

/** The English twin of an Arabic page, only when that English page is one Google may index. */
export function indexableTwin(en: string | null | undefined): string | null {
  return en && !isNoindexAreaPath(en) ? en : null
}

/** Every Arabic ↔ English pair, as [arabic path, english path]. Used by the sitemap. */
export function arEnPairs(): [string, string][] {
  const pairs: [string, string | null | undefined][] = [
    ["/ar/locations", "/locations"],
    ...[...AR_MOVERS_PAGES, ...AR_STORAGE_PAGES].map((p): [string, string | null] => [p.path, p.enPath]),
    ...AR_EMIRATES.flatMap((e): [string, string | null][] => [
      [`/ar/locations/${e.slug}`, englishCounterpart(e.slug)],
      ...e.areas.map((a): [string, string | null] => [`/ar/locations/${e.slug}/${a.slug}`, englishCounterpart(e.slug, a.slug)]),
    ]),
  ]
  return pairs.flatMap(([ar, en]): [string, string][] => {
    const twin = indexableTwin(en)
    return twin ? [[ar, twin]] : []
  })
}

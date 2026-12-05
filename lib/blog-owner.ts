/**
 * One owner-page link per feed blog post (Dec 2026 cannibalisation pass).
 *
 * Feed posts used to link only to other posts (the related strip), so the page that
 * should rank for a topic got no link from the articles about it. This picks the
 * single owner page for a post's intent and the exact-match anchor to use.
 *
 * Posts about movers, vehicles, luggage, documents, e-commerce, warehouses,
 * furniture or one specific area return null - those have their own silo owners
 * and must not be pulled onto a self-storage owner page.
 */
export interface OwnerLink {
  href: string
  anchor: string
  lead: string
}

const OTHER_SILO =
  /(mov(er|ing)|packer|relocat|vehicle|car-storage|car-self|luggage|document|e-?commerce|warehouse|boat|furniture|wardrobe|student|business|archive|art-|antique|jlt|marina|deira|al-quoz|al-barsha|barsha|downtown|business-bay|jvc|mirdif|jumeirah|motor-city|silicon|abu-dhabi|sharjah|ajman|al-ain|ras-al|fujairah|uae)/

export function ownerForPost(slug: string, title = ""): OwnerLink | null {
  const t = `${slug} ${title}`.toLowerCase().replace(/\s+/g, "-")
  if (OTHER_SILO.test(t)) return null
  if (/(price|pricing|cost|fee|cheap|afford|how-much)\b/.test(t))
    return { href: "/self-storage-dubai/prices", anchor: "self storage Dubai prices", lead: "See what affects the cost in our guide to" }
  if (/(near-me|nearby|local)/.test(t))
    return { href: "/self-storage-dubai/local-self-storage", anchor: "local self storage in Dubai", lead: "Prefer we come to you? Read about" }
  if (/(short-term|temporary)/.test(t))
    return { href: "/self-storage-dubai/short-term", anchor: "short term storage in Dubai", lead: "Need it for weeks, not months? See" }
  if (/(rent|units?\b|room|small-storage|space)/.test(t))
    return { href: "/self-storage-dubai/storage-units", anchor: "storage units in Dubai", lead: "Ready to book? See our" }
  if (/(self-stor|storage-dubai|storage-facilit|storage-compan|storage-guide|storage-tips)/.test(t))
    return { href: "/self-storage-dubai", anchor: "self storage in Dubai", lead: "Learn more about" }
  return null
}

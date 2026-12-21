#!/usr/bin/env node
/**
 * Writes lib/related-links.json: ten "Related pages" links for every sitemap page.
 *
 *   BASE=http://127.0.0.1:3999 node scripts/related-links.mjs
 *
 * Run it after adding or removing pages (the site must be running). Rules:
 * sitemap URLs only; never a page already linked in that page's own content;
 * a silo child page does not link to another silo's child; Arabic pages link to
 * Arabic pages; priority pages are preferred until they are well linked.
 */
import fs from "node:fs"

const BASE = process.env.BASE || "https://safestorage.ae"
const SITE = "https://safestorage.ae"
const PER_PAGE = 10
const PRIORITY = [
  "/self-storage-dubai", "/self-storage-dubai/local-self-storage", "/movers-abu-dhabi", "/moving-storage-sharjah",
  "/business-storage-dubai/warehouse-storage", "/self-storage-abu-dhabi", "/personal-storage-dubai/luggage-storage",
  "/self-storage-sharjah", "/personal-storage-dubai/car-storage",
]
const SKIP_TARGET = new Set(["/", "/ar", "/get-quote", "/privacy-policy", "/terms-and-conditions", "/ar/storage-quote"])
const CITIES = ["abu-dhabi", "ras-al-khaimah", "umm-al-quwain", "al-ain", "sharjah", "ajman", "fujairah", "dubai"]
const SERVICES = ["moving", "movers", "business", "personal", "student", "self-storage", "locations", "guides"]

// Headings that read badly as link text.
const LABEL = {
  "/business-storage-dubai/warehouse-storage": "Warehouse storage in Dubai",
  "/about": "About SafeStorage",
  "/contact": "Contact us",
  "/business-storage-dubai/document-storage": "Document storage in Dubai",
  "/business-storage-dubai/ecommerce-fulfilment": "E-commerce storage in Dubai",
}
const GENERIC = new Set(["storage", "dubai", "self", "blog", "uae", "the", "and", "for", "in", "of", "your", "guide", "movers", "moving", "locations", "ar", "abu", "dhabi"])
const words = (p) => p.split(/[/-]/).filter((w) => w.length > 2 && !GENERIC.has(w))
const get = async (p) => {
  const r = await fetch(BASE + p)
  if (!r.ok) throw new Error(`${r.status} ${p}`)
  return r.text()
}
const locs = async (f) => [...(await get(f)).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/")
const paths = [...new Set([...(await locs("/sitemap.xml")), ...(await locs("/sitemap-blogs.xml"))])].sort()

const decode = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim()
const label = {}
const existing = {}
for (let i = 0; i < paths.length; i += 6) {
  await Promise.all(paths.slice(i, i + 6).map(async (p) => {
    const html = await get(p)
    const h1 = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "")
    label[p] = LABEL[p] || h1.split(/\s*[:–—|،]\s*|,\s/)[0].replace(/[.?]$/, "").trim()
    const body = html.replace(/<(script|style|header|footer|nav)\b[\s\S]*?<\/\1>/g, "").replace(/<aside data-related[\s\S]*?<\/aside>/g, "")
    existing[p] = new Set([...body.matchAll(/<a\b[^>]*href="(?:https:\/\/safestorage\.ae)?(\/[^"#?]*)/g)].map((m) => m[1].replace(/(.)\/$/, "$1")))
  }))
}

// Silo membership, read from the silo definitions so the cross-silo rule matches the site's.
const siloSrc = fs.readdirSync("lib/silo").filter((f) => f.endsWith(".ts")).map((f) => fs.readFileSync(`lib/silo/${f}`, "utf8"))
const hubs = new Set([...siloSrc.join("\n").matchAll(/hub: "(\/[^"]+)"/g)].map((m) => m[1]))
const siloOf = {}
for (const src of siloSrc) {
  const consts = Object.fromEntries([...src.matchAll(/const (\w+) = "(\/[^"]+)"/g)].map((m) => [m[1], m[2]]))
  for (const m of src.matchAll(/silo: "(s\d+)",\s*path: (?:"([^"]+)"|(\w+))/g)) siloOf[m[2] || consts[m[3]]] = m[1]
  for (const m of src.matchAll(/"(\/[^"]+)": \{\s*silo: "(s\d+)"/g)) siloOf[m[1]] = m[2]
}

const isAr = (p) => p === "/ar" || p.startsWith("/ar/")
const city = (p) => CITIES.find((c) => p.includes(c)) || ""
const service = (p) => SERVICES.find((s) => p.includes(s)) || ""
const allowed = (from, to) => {
  if (isAr(from) !== isAr(to)) return false
  if (siloOf[from] && !hubs.has(from) && siloOf[to] && !hubs.has(to)) return siloOf[from] === siloOf[to] || to.startsWith("/locations")
  return true
}
const targets = paths.filter((p) => !p.startsWith("/blog") && !p.startsWith("/ru") && !SKIP_TARGET.has(p) && label[p])
const inbound = Object.fromEntries(targets.map((t) => [t, 0]))

function pick(from) {
  const score = (t) =>
    (siloOf[from] && siloOf[from] === siloOf[t] ? 6 : 0) +
    (city(from) && city(from) === city(t) ? 4 : 0) +
    (service(from) && service(from) === service(t) ? 3 : 0) +
    (PRIORITY.includes(t) ? 3 : 0) +
    (hubs.has(t) ? 1 : 0) +
    // shared topic words: a luggage post should link to luggage storage
    words(from).filter((w) => words(t).includes(w)).length * 8
  const pool = targets.filter((t) => t !== from && allowed(from, t) && !existing[from]?.has(t))
  const chosen = []
  const names = new Set([label[from]])
  while (chosen.length < PER_PAGE) {
    let best = null
    let bestScore = -Infinity
    for (const t of pool) {
      if (names.has(label[t])) continue
      // the more links a page already receives, the less it needs another
      const v = score(t) - inbound[t] * 0.35
      if (v > bestScore) { best = t; bestScore = v }
    }
    if (!best) break
    chosen.push(best)
    names.add(label[best])
    inbound[best]++
  }
  return chosen
}

const items = targets.map((t) => [t, label[t]])
const index = Object.fromEntries(targets.map((t, i) => [t, i]))
const map = {}
for (const p of paths.filter((p) => !p.startsWith("/ru"))) map[p] = pick(p).map((t) => index[t])
// Pages published after this file was written (a new blog post, say) still get links.
const fallback = PRIORITY.filter((t) => t in index).concat("/locations", "/moving-storage-dubai").map((t) => index[t]).slice(0, PER_PAGE)

fs.writeFileSync("lib/related-links.json", JSON.stringify({ items, map, fallback }))
const short = Object.entries(map).filter(([, v]) => v.length < PER_PAGE)
console.log("pages", Object.keys(map).length, "short", short.length, short.slice(0, 5).map(([p, v]) => `${p}:${v.length}`))
console.log("priority inbound", PRIORITY.map((t) => `${t}=${inbound[t]}`).join(" "))
for (const p of ["/about", "/self-storage-sharjah", "/ar/moving-storage/sharjah", "/blog/terminal-1-luggage-storage-at-dxb-vs-doorstep-pickup"])
  console.log(p, "->", (map[p] || []).map((i) => items[i][1]).join(" | "))

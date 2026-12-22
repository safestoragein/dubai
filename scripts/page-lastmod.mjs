#!/usr/bin/env node
/**
 * Builds lib/page-lastmod.json: URL path -> the date the page was LAST EDITED.
 *
 * Why: app/sitemap.ts used `new Date()` for every static URL, so all of them showed the
 * build time and Google could not tell which pages changed (audited 2026-12-05: 263 of 278
 * entries had the same timestamp). A page's date is now the newest git commit that touched
 * a file which renders it. Shared layout/header/footer edits are deliberately ignored.
 *
 * Run before deploying:   node scripts/page-lastmod.mjs      (needs full git history)
 * A path not in the JSON gets NO <lastmod> - a missing date is honest, a false one is not.
 */
import fs from "node:fs"
import path from "node:path"
import { execFileSync } from "node:child_process"

const root = process.cwd()
const sh = (args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim()
const exists = (f) => fs.existsSync(path.join(root, f))
const read = (f) => fs.readFileSync(path.join(root, f), "utf8")

// every URL the static sitemap lists
const sitemap = (await (await fetch(process.env.SITEMAP_URL || "https://safestorage.ae/sitemap.xml")).text())
const urls = [...sitemap.matchAll(/<loc>https:\/\/safestorage\.ae([^<]*)<\/loc>/g)].map((m) => m[1] || "/")

// pages added to the sitemap in code that the live one does not list yet
for (const extra of ["/ar", "/student-storage-abu-dhabi", "/storage-prices-abu-dhabi"]) if (!urls.includes(extra)) urls.push(extra)

const walk = (dir) =>
  fs.readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  )
const dataFiles = [...walk("lib/silo"), ...walk("lib/ar"), ...walk("lib/areas"), "lib/sharjah-areas.ts"].filter((f) => f.endsWith(".ts") && exists(f))
const dataText = Object.fromEntries(dataFiles.map((f) => [f, read(f)]))

function filesFor(url) {
  const p = url === "/" ? "" : url
  const out = new Set()
  // English routes live in the app/(en) route group; Arabic ones directly in app/ar.
  const base = p === "/ar" || p.startsWith("/ar/") ? "app" : "app/(en)"
  const direct = `${base}${p}/page.tsx`
  if (exists(direct)) out.add(direct)
  // dynamic segment sibling: /locations/sharjah/al-khan -> app/locations/sharjah/[area]/page.tsx
  const segs = p.split("/").filter(Boolean)
  if (!out.size && segs.length) {
    const parent = `${base}/${segs.slice(0, -1).join("/")}`
    if (exists(parent)) {
      for (const e of fs.readdirSync(path.join(root, parent))) if (e.startsWith("[") && exists(`${parent}/${e}/page.tsx`)) out.add(`${parent}/${e}/page.tsx`)
    }
  }
  // the data file that holds this page's OWN copy. Only a definition counts: a path that is
  // merely listed (a sibling array, a link) must not date the page it points at.
  const last = segs[segs.length - 1]
  const esc = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const defRe = new RegExp(`(path:\\s*"${esc}"|^\\s*"${esc}":\\s*\\{)`, "m")
  for (const [f, t] of Object.entries(dataText)) if (defRe.test(t)) out.add(f)
  // area pages: slug inside that emirate's own data file only
  const area = segs[0] === "locations" && segs.length === 3 ? [segs[1], segs[2]] : segs[0] === "ar" && segs[1] === "locations" && segs.length === 4 ? [segs[2], segs[3]] : null
  if (area) {
    const em = area[0].replace(/-/g, "")
    for (const [f, t] of Object.entries(dataText)) {
      const base = path.basename(f).replace(/\W/g, "")
      if ((base.includes(em) || (em === "sharjah" && f.endsWith("sharjah-areas.ts"))) && new RegExp(`slug:\\s*"${area[1]}"`).test(t)) out.add(f)
    }
  }
  return [...out]
}

// Last commit that changed the file's content. A pure move (R100) is not an edit, so follow through it.
function lastEdit(f) {
  const log = sh(["log", "--follow", "--name-status", "--format=@%cI", "--", f])
  for (const entry of log.split("@").filter(Boolean)) {
    const [date, ...changes] = entry.trim().split("\n").filter(Boolean)
    if (!changes.length || !changes.every((c) => c.startsWith("R100"))) return date
  }
  return ""
}

const out = {}
let missing = 0
for (const url of urls) {
  const files = filesFor(url)
  const dates = files.map(lastEdit).filter(Boolean).sort()
  if (dates.length) out[url] = dates[dates.length - 1]
  else missing++
}
fs.writeFileSync(path.join(root, "lib/page-lastmod.json"), JSON.stringify(out, null, 1) + "\n")
console.log(`${Object.keys(out).length} dated, ${missing} without a source file (they get no <lastmod>)`)

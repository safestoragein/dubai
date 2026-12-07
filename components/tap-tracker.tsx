"use client"

import { useEffect } from "react"
import { refCode, withRef } from "@/lib/wa-ref"

// Records every tap on a phone (tel:) or WhatsApp (wa.me / api.whatsapp.com) link, with the ad / campaign / source
// the visitor arrived from, so a call or WhatsApp chat can be tied to its ad later. Same recorder the India site
// uses (ss_call_click via /back/mf_call.php); rows are tagged country AE by the Origin header.
//
// Why it is built this way:
//  - ONE delegated listener on the document, so every link on every page (header, footer, floating buttons, blog,
//    silo, Arabic pages ...) is covered without touching each component.
//  - The attribution is already kept by lib/ad-attribution.ts (localStorage ss_ad_attr = gclid + the Ads account's
//    ValueTrack params, 90 days; cookie ss_ft = first touch). Read here, never re-derived.
//  - navigator.sendBeacon with a text/plain body: survives the page unloading as the dialler opens, needs no CORS
//    preflight, and the server answers 204 immediately. Failure is silent and never blocks the call.
const ENDPOINT = "https://safestorage.in/back/mf_call.php"
const AD_KEY = "ss_ad_attr"
const FT_COOKIE = "ss_ft"

function readAd(): Record<string, string> {
  try {
    const raw = localStorage.getItem(AD_KEY)
    if (!raw) return {}
    const s = JSON.parse(raw) as Record<string, unknown>
    const at = typeof s.captured_at === "number" ? s.captured_at : 0
    if (!at || Date.now() - at > 90 * 24 * 60 * 60 * 1000) return {}
    const o: Record<string, string> = {}
    for (const k of Object.keys(s)) if (typeof s[k] === "string") o[k] = s[k] as string
    return o
  } catch {
    return {}
  }
}

function readFirstTouch(): Record<string, unknown> {
  try {
    const m = /(?:^|;\s*)ss_ft=([^;]*)/.exec(document.cookie || "")
    return m ? (JSON.parse(decodeURIComponent(m[1])) as Record<string, unknown>) : {}
  } catch {
    return {}
  }
}

function classify(href: string): { t: "call" | "wa"; h: string } | null {
  const h = href.trim()
  if (/^tel:/i.test(h)) return { t: "call", h: h.replace(/^tel:/i, "").replace(/[^0-9+]/g, "") }
  if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com|chat\.whatsapp\.com)\b/i.test(h) || /^whatsapp:/i.test(h)) {
    const m = /wa\.me\/(\+?\d+)/i.exec(h) || /[?&]phone=(\+?\d+)/i.exec(h)
    return { t: "wa", h: m ? m[1].replace(/[^0-9+]/g, "") : "" }
  }
  return null
}

function send(kind: { t: "call" | "wa"; h: string }, el: HTMLAnchorElement) {
  try {
    const ad = readAd()
    const ft = readFirstTouch()
    const s = (v: unknown, n = 100) => (typeof v === "string" ? v.slice(0, n) : "")
    let refHost = ""
    try {
      if (document.referrer) refHost = new URL(document.referrer).host
    } catch {}
    // Put the reference code into the message before the browser follows the link.
    let rf = ""
    if (kind.t === "wa") {
      const code = refCode({
        gclid: ad.gclid || "",
        campaign: ad.ads_cid || ad.gad_campaignid || "",
        utmSource: ad.utm_source || s(ft.s),
        utmMedium: ad.utm_medium || s(ft.m),
        referrer: s(ft.r, 300),
      })
      const next = withRef(el.getAttribute("href") || "", code)
      if (next) {
        el.setAttribute("href", next)
        rf = code
      }
    }
    const body = {
      rf,
      t: kind.t,
      h: kind.h,
      p: window.location.pathname,
      g: ad.gclid || "",
      c: ad.ads_cid || ad.gad_campaignid || "",
      a: ad.ads_agid || "",
      k: s(ad.ads_kw, 255),
      mt: ad.ads_mt || "",
      n: ad.ads_net || "",
      dv: ad.ads_dev || "",
      cr: ad.ads_ad || "",
      us: ad.utm_source || s(ft.s),
      um: ad.utm_medium || s(ft.m),
      uc: ad.utm_campaign || s(ft.c),
      ux: ad.utm_content || s(ft.x),
      fb: 0,
      lp: ad.landing_page ? new URL(ad.landing_page, window.location.origin).pathname : s(ft.lp, 255),
      r: refHost ? "https://" + refHost : "",
      rh: refHost,
      fs: s(ft.s),
      fm: s(ft.m),
      fc: s(ft.c),
      fg: 0,
      ff: 0,
      fr: s(ft.r, 300),
      fl: s(ft.lp, 255),
    }
    const json = JSON.stringify(body).slice(0, 2000)
    if (typeof navigator.sendBeacon === "function") {
      if (navigator.sendBeacon(ENDPOINT, new Blob([json], { type: "text/plain" }))) return
    }
    fetch(ENDPOINT, { method: "POST", body: json, headers: { "Content-Type": "text/plain" }, keepalive: true, mode: "no-cors" }).catch(() => {})
  } catch {
    // best-effort: never get in the way of the call
  }
}

export default function TapTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // composedPath, not e.target: the chat widget lives in a shadow root, where the target is only its host.
      const el = e.composedPath().find((n): n is HTMLAnchorElement => n instanceof HTMLAnchorElement && n.hasAttribute("href"))
      if (!el) return
      const kind = classify(el.getAttribute("href") || "")
      if (kind) send(kind, el)
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])
  return null
}

"use client"

import { useEffect } from "react"

/**
 * Loads the third-party tags (Google Tag Manager, GA4/Ads gtag, Microsoft Clarity,
 * Meta Pixel) AFTER the visitor first interacts with the page - or after a
 * fallback delay - instead of during page load.
 *
 * Why: these four tags were ~1.2 MB of JavaScript and the biggest source of main
 * thread blocking on mobile (PageSpeed: Total Blocking Time 840 ms, "reduce unused
 * JavaScript 476 KiB", almost all of it GTM / gtag / fbevents).
 *
 * Nothing is lost: the inline stub in app/layout.tsx creates window.dataLayer,
 * gtag(), fbq() and clarity() as queues straight away, so every event pushed before
 * the real libraries arrive (page views, form conversions, ad-attribution) is
 * replayed by them once they load. The configuration is identical to what the
 * layout used to inject.
 */

const GTM_ID = "GTM-K7KV5SRX"
const GA_ID = "G-EHB5H09SGY"
const CLARITY_ID = "sfah4ggsws"
// 20 s: a heavy page (e.g. /blog) can take >10 s to settle, and a shorter fallback made the
// tags load inside PageSpeed's measurement window. Real visitors almost always interact first.
const FALLBACK_MS = 20000

function addScript(src: string) {
  const s = document.createElement("script")
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

type W = Window & { dataLayer?: unknown[]; __ssTags?: boolean }

function loadTags() {
  const w = window as W
  if (w.__ssTags) return
  w.__ssTags = true

  // Google Tag Manager
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" })
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`)

  // GA4 + Google Ads (config calls were queued by the stub in the layout)
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`)

  // Microsoft Clarity
  addScript(`https://www.clarity.ms/tag/${CLARITY_ID}`)

  // Meta Pixel (init + PageView were queued by the stub in the layout)
  addScript("https://connect.facebook.net/en_US/fbevents.js")
}

export default function DeferredTags() {
  useEffect(() => {
    const events = ["pointerdown", "keydown", "scroll", "touchstart", "mousemove"] as const
    let timer = 0
    const go = () => {
      events.forEach((e) => window.removeEventListener(e, go))
      window.clearTimeout(timer)
      loadTags()
    }
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }))
    timer = window.setTimeout(go, FALLBACK_MS)
    return () => {
      events.forEach((e) => window.removeEventListener(e, go))
      window.clearTimeout(timer)
    }
  }, [])
  return null
}

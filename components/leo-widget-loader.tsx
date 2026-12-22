"use client"

import { useEffect } from "react"
import Script from "next/script"
import { usePathname } from "next/navigation"

// Pages where the Leo/Storo chat launcher must not appear (lead-form landing pages
// already put the form in the hero). Everything else loads it as before.
const NO_WIDGET = ["/storage-quote", "/thank-you", "/self-storage-dubai/storage-space-for-rent", "/get-quote", "/ru/hranenie-veshchey", "/ar/storage-quote"]

// On desktop the round "customer support" button owns the bottom-right corner, so the Storo launcher
// is lifted to sit directly above it (56px button + 16px gap, from the 20px corner inset). The widget
// lives in a shadow root and sets its own position, so the rule has to be injected inside that root.
// Phones are untouched: there the sticky mobile bar is used instead of the support button.
const LIFT_CSS = "@media (min-width:1024px){.ss-dock{bottom:calc(5.75rem + var(--ss-inset,0px))!important}}"

function liftStoro() {
  let tries = 0
  const timer = window.setInterval(() => {
    const host = document.getElementById("safestorage-leo-root")
    const root = host?.shadowRoot
    if (host && root) {
      host.dir = "ltr" // the chat is English, also on the right-to-left Arabic pages
      if (!root.getElementById("ss-lift")) {
        const style = document.createElement("style")
        style.id = "ss-lift"
        style.textContent = LIFT_CSS
        root.appendChild(style)
      }
      window.clearInterval(timer)
    } else if (++tries > 40) {
      window.clearInterval(timer) // widget never mounted; give up quietly
    }
  }, 250)
}

export default function LeoWidgetLoader() {
  const path = (usePathname() || "").replace(/\/$/, "")
  const blocked = NO_WIDGET.includes(path)
  // If the widget was already loaded on an earlier page (client-side navigation), hide it here
  // and show it again elsewhere.
  useEffect(() => {
    const el = document.getElementById("safestorage-leo-root")
    if (el) el.style.display = blocked ? "none" : ""
  }, [blocked])
  if (blocked) return null
  return <Script src="/safestorage-chat-widget.iife.js" strategy="lazyOnload" onReady={liftStoro} />
}

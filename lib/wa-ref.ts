// Reference code carried inside the pre-filled WhatsApp message, e.g. "(Ref: GA-7K2QM)".
// The same code is saved with the website click (ss_call_click.ref_code). The team types it into the CRM when
// creating a quote, which copies that click's campaign / keyword / landing page onto the customer.
// The two letters are only a hint for the team: the CRM reads the source from the saved click, never from them.

const STORE = "ss_wa_ref"
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ" // no 0/O, 1/I/L: people retype this by hand
const DEFAULT_TEXT = "Hi, I'm interested in your storage services."
const OUR_NUMBER = "971505773388"

export type Touch = { gclid: string; campaign: string; utmSource: string; utmMedium: string; referrer: string }

export function channelPrefix(t: Touch): string {
  const src = t.utmSource.toLowerCase()
  const paid = /^(cpc|ppc|paid|paid_social|paidsocial|paid-social|social_paid)$/.test(t.utmMedium.toLowerCase())
  let host = ""
  try {
    if (t.referrer) host = new URL(t.referrer).host.toLowerCase()
  } catch {}
  if (t.gclid || (src.startsWith("google") && paid)) return "GA"
  // Unpaid Instagram (bio link, story) is not ad spend, matching the CRM's rule.
  if (/^(facebook|fb|meta|meta_ads)$/.test(src) || (/^(instagram|ig)$/.test(src) && paid)) return "MA"
  if (src === "chatgpt_ads") return "CG"
  if (src === "chatgpt.com" || /(chatgpt|perplexity|claude)\./.test(host)) return "AI"
  if (/(google|bing|duckduckgo|yahoo|ecosia|brave)\./.test(host) || t.utmMedium.toLowerCase() === "organic") return "OR"
  if (host || src) return "RF"
  return "DR"
}

// One code per visitor per channel/ad click. A fresh code on every tap would be lost: the recorder ignores
// repeat taps from the same visitor, so the second code would never be saved.
export function refCode(t: Touch): string {
  const prefix = channelPrefix(t)
  const key = [prefix, t.gclid, t.campaign].join("|")
  try {
    const s = JSON.parse(localStorage.getItem(STORE) || "{}") as { key?: string; code?: string }
    if (s.key === key && s.code) return s.code
  } catch {}
  const bytes = new Uint8Array(5)
  crypto.getRandomValues(bytes)
  const code = prefix + "-" + Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("")
  try {
    localStorage.setItem(STORE, JSON.stringify({ key, code }))
  } catch {}
  return code
}

// Returns the href with the code added to the message, or null when the link is not a chat with our number
// (share buttons and other numbers are left alone).
export function withRef(href: string, code: string): string | null {
  try {
    const u = new URL(href, "https://safestorage.ae")
    const number = u.host === "wa.me" ? u.pathname.replace(/\D/g, "") : (u.searchParams.get("phone") || "").replace(/\D/g, "")
    if (number !== OUR_NUMBER) return null
    const text = (u.searchParams.get("text") || DEFAULT_TEXT).replace(/\s*\(Ref: [A-Z0-9-]+\)/g, "")
    u.searchParams.delete("text")
    const rest = u.searchParams.toString()
    // encodeURIComponent, not URLSearchParams: WhatsApp shows "+" literally in some clients.
    return `${u.origin}${u.pathname}?${rest ? rest + "&" : ""}text=${encodeURIComponent(`${text} (Ref: ${code})`)}`
  } catch {
    return null
  }
}

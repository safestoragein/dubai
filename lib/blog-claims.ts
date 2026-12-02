/**
 * Two house rules applied to feed (CMS) blog content, because the feed's wording is
 * not ours to edit from here and 40+ posts disagree with each other:
 *
 *  1. ONE price. Wherever a post quotes SafeStorage's own rate - 12.65, "AED 99",
 *     "from 12 AED / sqft" and so on - it reads "AED 12 per sq ft per month".
 *     Third-party figures (movers, rent, sea freight, competitors) are untouched.
 *
 *  2. Climate control is stated plainly, never as a set-point. "20-25 degrees
 *     Celsius", "18-22C" and the humidity percentages that travel with them are
 *     replaced by "climate controlled". Outside / summer temperatures (45 degrees,
 *     38-42 degrees) are facts about Dubai, not promises about the unit, and stay.
 */

const SP = String.raw`(?:\s|&nbsp;|&#160;)`
export const OWN_RATE = "AED 12 per sq ft per month"

// "AED 12", "AED 12.65", "AED 99", "12.65 AED", "12 AED" + any unit/VAT words that follow.
const UNIT = String.raw`(?:${SP}*(?:\/|per|a|for each|each)${SP}*(?:sq\.?${SP}*ft\.?|sqft|square${SP}+f(?:oo|ee)t|month|box))*(?:${SP}*(?:per|a)${SP}+month|${SP}*monthly)?(?:,?${SP}*\(?(?:VAT[- ]inclusive|inclusive${SP}+of${SP}+VAT|VAT${SP}+inclusive|incl\.?${SP}*VAT|\+${SP}*VAT)\)?)?`
const OWN_RATE_RE = new RegExp(
  String.raw`(?:(?:AED|Dhs?)${SP}*(?:12(?:\.6[05])?|99(?:\.00)?)(?!\d|,\d|\.\d)|(?<![\d.,])12(?:\.6[05])?${SP}*(?:AED|Dhs?)(?![A-Za-z]))\+?${UNIT}`,
  "gi",
)
const BARE_RATE_RE = new RegExp(String.raw`(?<![\d.,])12\.6[05](?!\d)${UNIT}`, "gi")

export function unifyOwnPrice(text: string): string {
  if (!/12|99/.test(text)) return text
  return text
    .replace(OWN_RATE_RE, OWN_RATE)
    .replace(BARE_RATE_RE, OWN_RATE)
    // "from from", "AED 12 per sq ft per month per month" left by overlapping phrasings
    .replace(/\b(from|at)\s+\1\b/gi, "$1")
}

// A set-point: a 15-28 figure (or a range of them) with a degree sign / "degrees Celsius".
const NUM = String.raw`(?:1[5-9]|2[0-8])`
const RANGE = String.raw`${NUM}${SP}*(?:-|–|—|&ndash;|&mdash;|to|and)${SP}*(?:1[5-9]|2[0-9])`
const DEG = String.raw`(?:${SP}*(?:°|º|&deg;)${SP}*C?\b|${SP}*degrees?${SP}*(?:Celsius|C\b)|${SP}*C\b)`
const FAHR = String.raw`(?:${SP}*\(${SP}*\d{2,3}(?:${SP}*(?:-|–|to)${SP}*\d{2,3})?${SP}*(?:°|º)?${SP}*F${SP}*\))?`
// optional lead-in words that belong to the claim and go with it
const LEAD = String.raw`(?:(?:(?:a|an)${SP}+)?(?:constant|consistent|stable|controlled|steady)${SP}+temperature${SP}+(?:of${SP}+)?|(?:the${SP}+)?temp(?:erature)?${SP}+(?:maintains?|stays?|remains?|is${SP}+kept)${SP}+|(?:(?:artificially|consistently|always)${SP}+)?(?:maintained|kept|held|stored)${SP}+)?`
const PREP = String.raw`(?:(between|at|around|from|of|within)${SP}+)?`
// a range is always a set-point; a lone figure only after a preposition ("set AC to 24C" stays)
const SETPOINT_RANGE = new RegExp(String.raw`(${LEAD})${PREP}(?<![\d.])${RANGE}${DEG}${FAHR}`, "gi")
const SETPOINT_ONE = new RegExp(String.raw`(${LEAD})(?:(at|around|of|within)${SP}+)(?<![\d.])${NUM}${DEG}${FAHR}`, "gi")
// ", with humidity below 55%", "& the relative humidity is less than 55% and monitored 24/7",
// "and humidity levels between 45-55%", "with minimal relative humidity levels of no greater than 55%"
const HUMIDITY = new RegExp(
  String.raw`,?${SP}*(?:and|with|&amp;|&)?${SP}*(?:the${SP}+)?(?:(?:relative|minimal|minimum|low|controlled)${SP}+)*humidity(?:${SP}+levels?)?(?:${SP}+(?:is|are|being|of|at|stays?|remains?))?${SP}*(?:between|below|under|less${SP}+than|no${SP}+greater${SP}+than|no${SP}+higher${SP}+than|at|of)?${SP}*\d{1,2}(?:${SP}*(?:-|–|to)${SP}*\d{1,2})?${SP}*%(?:${SP}+and${SP}+monitored${SP}+24\/7)?`,
  "gi",
)

const HAS_SETPOINT = new RegExp(`(?:${RANGE}|${NUM})${DEG}`, "i")

function setpointReplacement(lead: string, prep?: string): string {
  const l = (lead || "").toLowerCase()
  if (/temperature/.test(l) && /(constant|consistent|stable|controlled|steady)/.test(l)) return "climate controlled storage"
  const p = (prep || "").toLowerCase()
  // "storage at 20-25C" -> "storage in climate controlled units"; every other form
  // ("will be between 20-25C", "maintained at ...", "the temp maintains ...") -> "climate controlled".
  return !l && (p === "at" || p === "around") ? "in climate controlled units" : "climate controlled"
}

export function plainClimate(text: string): string {
  if (!HAS_SETPOINT.test(text) && !/humidity[^<]{0,60}\d{1,2}\s*%/i.test(text)) return text
  return text
    .replace(SETPOINT_RANGE, (_m, lead: string, prep?: string) => setpointReplacement(lead, prep))
    .replace(SETPOINT_ONE, (_m, lead: string, prep?: string) => setpointReplacement(lead, prep))
    .replace(HUMIDITY, "")
    .replace(/climate controlled(?:\s*(?:,|&amp;|and|with)?\s*climate controlled)+/gi, "climate controlled")
    .replace(/\s{2,}/g, " ")
}

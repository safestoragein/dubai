/**
 * SINGLE SOURCE OF TRUTH for where SafeStorage UAE keeps goods.
 *
 * There is ONE warehouse: DIP-1, Dubai (owner, 21 Dec 2026). There is NO
 * warehouse in Sharjah, Ajman or any other emirate; those are collection areas
 * and goods are stored in Dubai. An earlier change (4 Sep) said otherwise and
 * was wrong. Never state or imply that goods stay in their own emirate.
 */

export type Facility = {
  /** Emirate key of the warehouse. */
  key: "dubai"
  /** Emirate name as published. */
  emirate: string
  /**
   * Full published address, or null when we operate there but are not yet
   * publishing the address. Null is a real state, not a TODO — pages render
   * correctly either way.
   */
  address: string | null
  /** Short label used mid-sentence, e.g. "our Dubai warehouse". */
  shortLabel: string
}

export const FACILITIES: Facility[] = [
  {
    key: "dubai",
    emirate: "Dubai",
    address: "Building 23, Warehouse 5, DIP-1, Dubai, United Arab Emirates",
    shortLabel: "our Dubai warehouse",
  },
]

export const FACILITY_BY_KEY = Object.fromEntries(FACILITIES.map((f) => [f.key, f])) as Record<
  Facility["key"],
  Facility
>

/** Emirate names, e.g. ["Dubai", "Sharjah", "Ajman"]. */
export const FACILITY_EMIRATES = FACILITIES.map((f) => f.emirate)

/** Only the facilities whose address is publishable today. */
export const FACILITIES_WITH_ADDRESS = FACILITIES.filter((f) => f.address)

/**
 * The one facility allowed into JSON-LD / GBP. See SCHEMA WARNING above.
 * Always resolves to a facility that actually has an address.
 */
export const SCHEMA_FACILITY = FACILITIES_WITH_ADDRESS[0] ?? FACILITY_BY_KEY.dubai

/** Joins emirate names for prose. */
export function facilityListSentence(names: string[] = FACILITY_EMIRATES): string {
  if (names.length === 0) return ""
  if (names.length === 1) return names[0]
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
}

/** One sentence saying where goods are kept: always the Dubai warehouse. */
export function storageLocationSentence(_key?: Facility["key"] | null): string {
  return `Your belongings are stored at our warehouse, ${SCHEMA_FACILITY.address}.`
}

/** True when we operate in this emirate at all. */
export function hasFacility(key: string): boolean {
  return Boolean(FACILITY_BY_KEY[key as Facility["key"]])
}

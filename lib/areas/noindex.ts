/**
 * Area pages kept for visitors and internal links but kept OUT of Google's index
 * and the sitemap (Dec 2026 cannibalisation pass).
 *
 * Semrush AE (2026-12-05): these micro-area pages share one template
 * ("Storage in X | Collection From Your Door"), rank only at #50-100, and sat in
 * the same results as their emirate hub for "self storage sharjah/ajman",
 * "storage near me" and "northern emirates self storage" - splitting the signal
 * the hub needs. Pages that rank top-30 or carry real volume are NOT listed:
 *   sharjah: al-taawun (#26), al-qulayaah (#29, Arabic twin #6)
 *   ajman:   emirates-city (#2), al-bustan (#7), al-nuaimiya (#9)
 *
 * To bring a page back: delete it here. A page that earns a unique rewrite
 * (named buildings, real pickup lead times, distance to the facility) should be
 * re-listed.
 */
export const NOINDEX_AREA_PATHS: ReadonlySet<string> = new Set([
  // Sharjah (facility in Sharjah; hub = /locations/sharjah)
  "/locations/sharjah/al-layyah",
  "/locations/sharjah/al-qasimia",
  "/locations/sharjah/al-khan",
  "/locations/sharjah/maysaloon",
  "/locations/sharjah/al-nahda",
  "/locations/sharjah/rolla",
  "/locations/sharjah/al-majaz",
  "/locations/sharjah/muwaileh",
  "/locations/sharjah/abu-shagara",
  "/locations/sharjah/industrial-areas",
  // Ajman (hub = /locations/ajman)
  "/locations/ajman/al-zahra",
  "/locations/ajman/al-rumailah",
])

export const isNoindexAreaPath = (path: string): boolean => NOINDEX_AREA_PATHS.has(path)

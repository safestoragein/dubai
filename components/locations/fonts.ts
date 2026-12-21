import localFont from "next/font/local"

/**
 * Type for the emirate/area pages. emirate-theme.module.css reads --font-sora and
 * --font-manrope, so a page using that stylesheet has to apply BOTH variable
 * classes or it silently falls back to the site's Inter.
 *
 * Font files live in app/fonts, so a build never has to download from Google.
 */
export const sora = localFont({ src: "../../app/fonts/sora-latin.woff2", weight: "100 800", display: "swap", variable: "--font-sora" })
export const manrope = localFont({ src: "../../app/fonts/manrope-latin.woff2", weight: "200 800", display: "swap", variable: "--font-manrope" })

/** Apply to the outermost element of any page using emirate-theme.module.css. */
export const emirateFontVars = `${sora.variable} ${manrope.variable}`

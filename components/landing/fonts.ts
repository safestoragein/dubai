import localFont from "next/font/local"
import families from "./font-families.module.css"

// The landing comp is typeset in Sora (headings) + Manrope (body). Files live in
// app/fonts, so a build never has to download from Google.
export const sora = localFont({ src: "../../app/fonts/sora-latin.woff2", weight: "100 800", display: "swap", variable: "--font-sora" })
export const manrope = localFont({ src: "../../app/fonts/manrope-latin.woff2", weight: "200 800", display: "swap", variable: "--font-manrope" })

// Arabic pages (/ar/moving-storage*): Sora and Manrope are Latin-only, so Arabic
// text would fall back to a system face. Cairo pairs with them and has the glyphs.
const cairoArabic = localFont({ src: "../../app/fonts/cairo-arabic.woff2", weight: "200 1000", display: "swap", variable: "--cairo-ar", declarations: [{ prop: "unicode-range", value: "U+0600-06FF,U+0750-077F,U+0870-088E,U+0890-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC" }], adjustFontFallback: false, preload: false })
const cairoLatin = localFont({ src: "../../app/fonts/cairo-latin.woff2", weight: "200 1000", display: "swap", variable: "--cairo-lat", declarations: [{ prop: "unicode-range", value: "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" }], preload: false })
export const cairo = { variable: `${cairoArabic.variable} ${cairoLatin.variable} ${families.cairo}` }

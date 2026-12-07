import { Manrope } from "next/font/google"

// /ru pages: Sora has no Cyrillic, so Manrope serves headings too. Same CSS variable names as
// ./fonts, so the landing CSS modules work unchanged. Kept in its own file so English pages
// do not preload Cyrillic files.
export const manropeRu = Manrope({ subsets: ["cyrillic", "latin"], display: "swap", variable: "--font-manrope" })
export const headingRu = Manrope({ subsets: ["cyrillic", "latin"], display: "swap", variable: "--font-sora" })

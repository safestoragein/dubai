import { Cairo } from "next/font/google"

// Arabic ads landing page: Cairo for body and headings, under the same CSS variable names as
// ./fonts so the landing CSS modules work unchanged.
export const manropeAr = Cairo({ subsets: ["arabic", "latin"], display: "swap", variable: "--font-manrope" })
export const headingAr = Cairo({ subsets: ["arabic", "latin"], display: "swap", variable: "--font-sora" })

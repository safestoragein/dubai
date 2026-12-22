import type { Metadata } from "next"
import SchemaScript from "@/components/schema-script"
import { homePageSchema } from "@/lib/structured-data"

import { manrope, sora } from "@/components/landing/fonts"
import { LandingHero, LandingTrust } from "@/components/landing/landing-top"
import { LandingIntro } from "@/components/landing/landing-intro"
import { LandingUsp } from "@/components/landing/landing-usp"
import { LandingCompare } from "@/components/landing/landing-compare"
import { LandingServices, LandingSteps, LandingWhy } from "@/components/landing/landing-services"
import { LandingTypes } from "@/components/landing/landing-types"
import { LandingReviews } from "@/components/landing/landing-reviews"
import { LandingInsights } from "@/components/landing/landing-insights"
import { LandingConnect } from "@/components/landing/landing-connect"
import { LandingFaq } from "@/components/landing/landing-faq"
import s from "@/components/landing/landing.module.css"
import { getSeoOverride, withSeoMetadata, schemasWithOverride } from "@/lib/seo-override"
import { SeoExtraSections, SeoIntro } from "@/components/seo-extras"

const baseMetadata: Metadata = {
  title: { absolute: "Best Secure Storage Solution in the UAE | Safe Storage UAE" },
  description:
    "Secure storage across the UAE for homes, offices & businesses. We collect from Dubai, Abu Dhabi, Sharjah & more and store at our Dubai facility, 24/7 monitored.",
  keywords:
    "Best Self Storage in Dubai, Self Storage Company in Dubai, Personal and Business Self Storage, Storage Service in Dubai, Premium Self Storage, Self Storage Dubai, Self Storage in Dubai, Storage Dubai, Storage in Dubai, Household Storage Dubai, Safe Storage UAE, Self Storage UAE, Storage UAE, Storage in UAE, Self Storage Abu Dhabi, Storage Sharjah",
  // og:title now matches the page title — they previously disagreed, and both
  // image paths (/og-home.jpg, /twitter-home.jpg) pointed at files that did not
  // exist in public/, so every share rendered with a broken image.
  openGraph: {
    url: "https://safestorage.ae",
    siteName: "SafeStorage UAE",
    images: [
      {
        url: "/og-cover-2026.jpg",
        width: 1200,
        height: 630,
        alt: "SafeStorage UAE Facility",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-cover-2026.jpg"],
  },
  alternates: {
    canonical: "https://safestorage.ae",
    languages: { "en-AE": "https://safestorage.ae", "ar-AE": "https://safestorage.ae/ar", "x-default": "https://safestorage.ae" },
  },
}

// Per-field overrides from the back office (modules/seo_pages); every field falls
// back to the text above/below when unset. ISR so a missed feed read self-heals.
export const revalidate = 3600
export async function generateMetadata(): Promise<Metadata> {
  return withSeoMetadata(baseMetadata, await getSeoOverride("/"))
}

/**
 * Homepage — rebuilt on the approved SafeStorage UAE comp.
 *
 * Every section below is the comp's layout carrying this site's own copy,
 * pricing and internal links. Styling is scoped to components/landing/
 * landing.module.css so the rest of the site is untouched; the Sora/Manrope
 * font variables are applied on the wrapper rather than in the root layout
 * for the same reason.
 *
 * The FAQ accordion is the one section with no equivalent in the comp; it is
 * kept because it answers the questions that stop people booking.
 */
export default async function LandingPage() {
  const o = await getSeoOverride("/")
  return (
    <div className={`${s.page} ${sora.variable} ${manrope.variable}`}>
      {/* WebPage node for the homepage only — see lib/structured-data.ts */}
      <SchemaScript schema={schemasWithOverride([homePageSchema], o)} />

      <LandingHero uae h1={o?.h1} />
      <LandingTrust uae />
      <SeoIntro override={o} />
      <LandingServices uae />
      <LandingSteps uae />
      <LandingWhy uae />
      <LandingTypes />
      <LandingUsp />
      <LandingCompare />
      <LandingReviews />
      <LandingInsights />
      <LandingFaq items={o?.faqs} />
      <SeoExtraSections override={o} />
      <LandingConnect uae />
      <LandingIntro />
    </div>
  )
}

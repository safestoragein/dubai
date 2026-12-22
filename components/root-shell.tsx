import type React from "react"
import "@/app/globals.css"
import localFont from "next/font/local"
import { ThemeProvider } from "@/components/theme-provider"
import { NavigationGuardProvider } from "@/components/providers/navigation-guard"
import Header from "@/components/header"
import Footer from "@/components/footer"
import SiteChrome from "@/components/site-chrome"
import FloatingContactButtons from "@/components/floating-contact-buttons"
import SocialProofToast from "@/components/social-proof-toast"
import StickyMobileCta from "@/components/sticky-mobile-cta"
import ViewportZoomReset from "@/components/viewport-zoom-reset"
import MotionProvider from "@/components/motion-provider"
import AdAttributionCapture from "@/components/ad-attribution-capture"
import TapTracker from "@/components/tap-tracker"
import LeoWidgetLoader from "@/components/leo-widget-loader"
import DeferredTags from "@/components/deferred-tags"
import RelatedLinks from "@/components/related-links"
import { allSchemas } from "@/lib/structured-data"

// Optimize font loading
const inter = localFont({
  src: "../app/fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  preload: true,
  variable: "--font-inter",
})

// The header, footer and widgets are English, so on Arabic pages they stay left-to-right.
// display:contents keeps the wrapper out of the layout (the sticky header still sticks).
function Chrome({ rtl, children }: { rtl: boolean; children: React.ReactNode }) {
  return rtl ? (
    <div dir="ltr" lang="en" style={{ display: "contents" }}>
      {children}
    </div>
  ) : (
    <>{children}</>
  )
}

export default function RootShell({
  children,
  lang = "en",
}: Readonly<{
  children: React.ReactNode
  lang?: "en" | "ar"
}>) {
  const rtl = lang === "ar"
  return (
    <html lang={lang} dir={rtl ? "rtl" : undefined} suppressHydrationWarning className={inter.variable}>
      <head>
        {/* Self-heal for a missing stylesheet. If a cached page asks for CSS/JS a
            later deploy removed (or the file simply fails to load), reload ONCE
            with a cache-busting query instead of showing an unstyled page. The
            sessionStorage flag stops any reload loop; it is cleared again as soon
            as a page renders with its CSS. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var K="ss-heal";function heal(){try{if(sessionStorage.getItem(K))return;sessionStorage.setItem(K,"1")}catch(e){return}var u=new URL(location.href);u.searchParams.set("_r",Date.now());location.replace(u.toString())}window.addEventListener("error",function(e){var t=e.target,s=t&&(t.href||t.src)||"";if(t&&(t.tagName==="LINK"||t.tagName==="SCRIPT")&&s.indexOf("/_next/static/")>-1)heal()},true);window.addEventListener("load",function(){var ok=getComputedStyle(document.documentElement).getPropertyValue("--ss-css").trim()==="1";if(!ok)heal();else try{sessionStorage.removeItem(K)}catch(e){}})}catch(e){}})();`,
          }}
        />
        {/* Fonts are self-hosted by next/font; tag hosts load on first interaction, so no early preconnects. */}

        {/* DNS Prefetch for analytics */}
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />

        {/* Structured Data / Schema.org - All 13+ Schema Types for AI Overviews & Rich Snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(allSchemas)
          }}
        />

        {/* Third-party tags (GTM, GA4/Ads, Clarity, Meta Pixel) are loaded by
            <DeferredTags /> after the first interaction (or 10 s), keeping ~1.2 MB of
            JavaScript off the critical path. This stub only creates the queues, so
            events fired earlier (dataLayer pushes, page views, config calls) are replayed
            when the real libraries arrive. IDs: GTM-K7KV5SRX, G-EHB5H09SGY,
            AW-18376343398 (the UAE Ads account), Pixel 1103687542190576. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-EHB5H09SGY');gtag('config','AW-18376343398');window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};!function(f,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);fbq('init','1103687542190576');fbq('track','PageView');`,
          }}
        />
      </head>
      <body className={inter.className}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-K7KV5SRX"
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Meta Pixel Code (noscript) - lives in <body>; an <img> is not valid inside <head> */}
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1103687542190576&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code (noscript) */}

        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <NavigationGuardProvider>
            <MotionProvider>
              <Chrome rtl={rtl}><SiteChrome><Header /></SiteChrome></Chrome>
              <main className="flex-1">{children}</main>
              <Chrome rtl={rtl}>
              <SiteChrome>
                <RelatedLinks />
                <Footer />
                <FloatingContactButtons />
                <SocialProofToast />
                {/* Fixed bottom CTA bar, phones/tablets only. Server-rendered so it
                    is in the first paint rather than appearing after hydration. */}
                <StickyMobileCta />
              </SiteChrome>
              {/* Leo, the lead-capture chat widget. One self-mounting bundle:
                  it renders inside a shadow root, so its Tailwind reset cannot
                  reach this page and this page's CSS cannot reach into it.
                  lazyOnload keeps it out of the critical path - a chat launcher
                  has no business competing with the page for first paint. */}
              <LeoWidgetLoader />
              <DeferredTags />
              <ViewportZoomReset />
              <AdAttributionCapture />
              <TapTracker />
              </Chrome>
            </MotionProvider>
          </NavigationGuardProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

import type React from "react"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Inter } from "next/font/google"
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
import { allSchemas } from "@/lib/structured-data"

// Optimize font loading
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL('https://safestorage.ae'),
  title: {
    default: "SafeStorage Dubai - Premium Self Storage Solutions | Call +971505773388",
    template: "%s | SafeStorage Dubai"
  },
  description: "Dubai's most trusted self storage facility offering secure units, 24/7 security, and door-to-door service. Call +971505773388 for instant quote.",
  keywords: "self storage dubai, storage units dubai, secure storage dubai, business storage, personal storage, vehicle storage, document storage, storage facility dubai, dubai storage solutions, furniture storage dubai, moving storage dubai",
  authors: [{ name: "SafeStorage Dubai" }],
  creator: "SafeStorage Dubai",
  publisher: "SafeStorage Dubai",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // NOTE: deliberately no `title`, `description` or `url` here.
  //
  // Child pages inherit this block wholesale when they do not declare their own.
  // With a hardcoded url/title, every such page emitted the HOMEPAGE og:url and
  // og:title — contradicting its own canonical tag, so any share of /contact,
  // /how-it-works etc. resolved back to the homepage. The identical
  // twitter:title also appeared on virtually every page.
  //
  // Omitting them makes Next.js derive og:title / twitter:title from each page's
  // own `title`, and og:description / twitter:description from its `description`.
  // Pages that need an explicit og:url (the homepage, key landing pages) declare
  // their own openGraph block.
  openGraph: {
    siteName: "SafeStorage Dubai",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/og-cover-2026.jpg",
        width: 1200,
        height: 630,
        alt: "SafeStorage Dubai - Premium Storage Facility"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-cover-2026.jpg"],
    creator: "@safestoragedubai"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://safestorage.ae",
    languages: {
      'en-AE': 'https://safestorage.ae',
    }
  },
  verification: {
    // Bing Webmaster Tools. Keep this even after verification succeeds —
    // removing it un-verifies the site. Same token as /BingSiteAuth.xml.
    other: {
      'msvalidate.01': 'CE2999A01424EE6AAAD6644FD9815A8B',
      // Pinterest domain claim. Same rule — leave it in place permanently.
      'p:domain_verify': '18dd736ed5ee9262f349f008791004ed',
    },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A2463",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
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
              <SiteChrome><Header /></SiteChrome>
              <main className="flex-1">{children}</main>
              <SiteChrome>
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
            </MotionProvider>
          </NavigationGuardProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

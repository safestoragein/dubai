import type { Metadata, Viewport } from "next"

// Shared by both root layouts (app/(en) and app/ar).
export const metadata: Metadata = {
  metadataBase: new URL('https://safestorage.ae'),
  title: {
    default: "SafeStorage UAE - Premium Self Storage Solutions | Call +971505773388",
    template: "%s | SafeStorage UAE"
  },
  description: "The UAE's trusted self storage company offering secure units, 24/7 security, and door-to-door pickup across the UAE. Call +971505773388 for instant quote.",
  authors: [{ name: "SafeStorage UAE" }],
  creator: "SafeStorage UAE",
  publisher: "SafeStorage UAE",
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
    siteName: "SafeStorage UAE",
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/og-cover-2026.jpg",
        width: 1200,
        height: 630,
        alt: "SafeStorage UAE - Premium Storage Facility"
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


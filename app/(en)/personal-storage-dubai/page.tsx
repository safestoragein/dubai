import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { Home, Truck, Lock, Calendar, Boxes, Headphones, Package, Sofa, CheckCircle2, GraduationCap } from "lucide-react"
import SchemaScript from "@/components/schema-script"
import SiloBreadcrumb from "@/components/silo-breadcrumb"

import { manrope, sora } from "@/components/landing/fonts"
import { CtaBand } from "@/components/landing/page-hero"
import { LandingTrust } from "@/components/landing/landing-top"
import { LandingSteps } from "@/components/landing/landing-services"
import { LandingReviews } from "@/components/landing/landing-reviews"
import { LandingConnect } from "@/components/landing/landing-connect"
import { UspRail } from "@/components/landing/usp-rail"
import { FeatScroller } from "@/components/landing/feat-scroller"
import FaqAccordion from "@/components/landing/faq-accordion"
import { personalFaqs } from "./faqs"
import s from "@/components/landing/landing.module.css"
import h from "./hero.module.css"
import Reveal from "./Reveal"
import { RentBeforeAfter, RentFacility, RentHero, RentProtection } from "@/components/silo/rent-extras"
import { getSeoOverride, withSeoMetadata, schemasWithOverride } from "@/lib/seo-override"
import { SeoExtraSections, SeoIntro } from "@/components/seo-extras"

const baseMetadata: Metadata = {
  // `absolute` so the root template does not append a second brand; the full
  // string stays inside Google's ~60-character display limit.
  // The spec lists this URL twice; the later entry wins, as it did for
  // /document-storage in ee17df0.
  title: { absolute: "Personal Storage Dubai | Furniture & Household – SafeStorage" },
  // Spec wording with two corrections. It reads "starting AED 24/mo", a figure
  // published nowhere else on the site — the only price we publish is
  // our own price (the site no longer publishes pricing) — and "free pickup & delivery", which df0df39 / 166d65a
  // removed sitewide because transport is charged.
  description:
    "Personal storage in Dubai for furniture, boxes and household items. We collect from your door and bring items back when you need them. Free quote.",
  keywords:
    "Personal storage Dubai, Household storage, Home storage Dubai, Furniture storage, Self storage Dubai, Decluttering storage, Student storage Dubai, Seasonal storage, Short term storage, Long term storage, Luggage storage Dubai, Apartment storage, Storage with pickup, SafeStorage personal",
  openGraph: {
    images: [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage Dubai" }],
    url: "https://safestorage.ae/personal-storage-dubai",
    siteName: "SafeStorage Dubai",
    locale: "en_AE",
    type: "website",
  },
  alternates: {
    canonical: "https://safestorage.ae/personal-storage-dubai",
  },
}

const features = [
  { Icon: Home, title: "Home Decluttering", body: "Free up space by storing seasonal items, extra furniture and belongings." },
  { Icon: Truck, title: "Door-to-door Service", body: "We collect and deliver your items door-to-door." },
  { Icon: Lock, title: "Secure & Safe", body: "24/7 surveillance in a clean, secure facility." },
  { Icon: Calendar, title: "Flexible Duration", body: "Store for as long as you need — no long-term commitment." },
  { Icon: Boxes, title: "Any Item, Any Size", body: "From boxes and documents to furniture and appliances." },
  { Icon: Headphones, title: "Easy Support", body: "A friendly team ready to help at every step." },
]

const useCases = [
  { Icon: Truck, title: "Moving & Relocation", body: "Between leases or renovating? We collect from the old home and deliver to the new one." },
  { Icon: Home, title: "Downsizing", body: "Keep your cherished items safe when moving to a smaller space." },
  { Icon: GraduationCap, title: "Student Storage", body: "For summer breaks or a semester abroad." },
  { Icon: Calendar, title: "Seasonal Items", body: "Winter clothes, decorations and sports gear, stored until you need them." },
]

// each item with a small colour emoji (owner's choice, as on the student page)
const items = [
  { e: "🛋️", t: "Sofas and armchairs" }, { e: "🛏️", t: "Beds and mattresses" }, { e: "🍽️", t: "Dining tables and chairs" },
  { e: "🚪", t: "Wardrobes and cabinets" }, { e: "🧺", t: "Appliances" }, { e: "👕", t: "Clothing and seasonal wear" },
  { e: "🧳", t: "Suitcases and travel bags" }, { e: "📚", t: "Books and personal items" }, { e: "🎄", t: "Holiday decorations" },
  { e: "🧸", t: "Children's toys and baby gear" }, { e: "🚲", t: "Sports equipment and bicycles" }, { e: "💻", t: "Electronics and gadgets" },
  { e: "🖼️", t: "Artwork and sentimental items" }, { e: "🧶", t: "Rugs and soft furnishings" }, { e: "🪴", t: "Garden and outdoor furniture" },
]

// `anim` = how the icon acts out the size (see hero.module.css)
const sizes = [
  { Icon: Package, size: "25–50 sq ft", label: "Small", fits: "10–20 boxes or a few household items", anim: "squeeze" },
  { Icon: Sofa, size: "50–100 sq ft", label: "Medium", fits: "A 1–2 bedroom apartment's contents", anim: "bounce" },
  { Icon: Home, size: "100–200 sq ft", label: "Large", fits: "A full 3-bedroom apartment", anim: "grow" },
] as const

const personalStorageSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Personal Household Storage Dubai',
    description: 'Store household furniture, seasonal items, and moving boxes in Dubai with door-to-door pickup from your door. Pay only for the space you use.',
    provider: { '@id': 'https://safestorage.ae/#organization' },
    url: 'https://safestorage.ae/personal-storage-dubai',
    areaServed: { '@type': 'City', name: 'Dubai' },
    serviceType: 'Personal Storage',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://safestorage.ae/personal-storage-dubai#webpage',
    name: 'Personal Household Storage Dubai | Furniture & Boxes',
    description: 'Store household furniture, seasonal items, and moving boxes in Dubai with door-to-door pickup. Pay only for the space you use.',
    url: 'https://safestorage.ae/personal-storage-dubai',
    isPartOf: { '@id': 'https://safestorage.ae/#website' },
    inLanguage: 'en-AE',
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: personalFaqs.slice(0, 5).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
]

// Per-field overrides from the back office (modules/seo_pages). Every field
// falls back to the hard-coded text in this file when unset; ISR so a missed
// feed read self-heals within the hour.
export const revalidate = 3600
export async function generateMetadata(): Promise<Metadata> {
  return withSeoMetadata(baseMetadata, await getSeoOverride("/personal-storage-dubai"))
}

export default async function PersonalStoragePage() {
  const o = await getSeoOverride("/personal-storage-dubai")
  return (
    <>
      <SiloBreadcrumb
        trail={[
          { name: "Home", href: "/" },
          { name: "Personal Storage Dubai" },
        ]}
      />
      <SchemaScript schema={schemasWithOverride(personalStorageSchemas, o)} />

      <div className={`${s.page} ${sora.variable} ${manrope.variable}`}>
        {/* H1 carries the target term "Personal Storage Dubai". */}
        <RentHero path="/personal-storage-dubai" h1={o?.h1} />
        <SeoIntro override={o} />

        <LandingTrust />

        <LandingSteps />

        <RentFacility />

        {/* WHY */}
        <section className={s.wrap} id="why">
          <div className={`${s.darkBand} ${s.whyBand}`}>
            <div className={`${s.howHead} ${s.bandHead}`}>
              <div>
                <span className={s.howEyebrow}>Why SafeStorage</span>
                <h2>
                  Storage built around <br className={s.mBreak} />
                  <em>your home.</em>
                </h2>
              </div>
            </div>
            <FeatScroller>
              {features.map(({ Icon, title, body }) => (
                <div className={s.feat} key={title}>
                  <div className={s.featIcon} aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </FeatScroller>
            <p className={s.scrollHint}>Swipe for more →</p>
          </div>
        </section>

        {/* WHO WE HELP */}
        <RentProtection />

        <section className={`${s.section} ${s.wrap}`} id="who-we-help">
          <UspRail
            head={
              <div className={s.uspHead}>
                <span className={s.howEyebrow}>Who we help</span>
                <h2>
                  Perfect for <em>every situation.</em>
                </h2>
                <p className={s.splitBlurb} style={{ marginBottom: 0 }}>
                  Moving, downsizing, or just need extra space — we&apos;ve got you covered.
                </p>
              </div>
            }
          >
            {useCases.map(({ Icon, title, body }, i) => (
              <article className={s.usp} key={title}>
                <span className={s.uspNum} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className={s.uspIcon} aria-hidden="true">
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </UspRail>
          <p className={s.scrollHint}>Swipe for more →</p>
        </section>

        {/* WHAT YOU CAN STORE + PRICING */}
        <section className={`${s.section} ${s.wrap}`} id="pricing" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Pricing</span>
              <h2>
                Pay only for <em>the space you use.</em>
              </h2>
            </div>
            <p>From a few boxes to a full apartment — get a free, itemised quote for exactly what you store.</p>
          </div>

          <Reveal>
            <div className={s.miniGrid}>
              {sizes.map(({ Icon, size, label, fits, anim }, i) => (
                <div
                  className={`${s.miniCard} ${h.plan}`}
                  style={{ ["--i" as string]: i } as CSSProperties}
                  key={size}
                >
                  <span className={`${s.miniIcon} ${h.planIcon} ${h[anim]}`} aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <b>
                      {size} · {label} <span style={{ fontWeight: 600, fontSize: 12, color: "var(--muted)" }}>(Estimated)</span>
                    </b>
                    <small>{fits}</small>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className={s.miniFacts}>
            <span><CheckCircle2 aria-hidden="true" /> No setup fees</span>
            <span><CheckCircle2 aria-hidden="true" /> Door-to-door service</span>
            <span><CheckCircle2 aria-hidden="true" /> 24/7 security monitoring</span>
            <span><CheckCircle2 aria-hidden="true" /> Month to month, no long lock-in</span>
          </div>

          <h3 className={s.miniHead}>What Dubai residents typically store</h3>
          <div className={s.areaMarquees}>
            {[items.slice(0, 8), items.slice(8)].map((row, r) => (
              <div className={s.marquee} key={r}>
                <div className={`${s.marqueeTrack} ${r === 1 ? s.marqueeReverse : ""}`}>
                  {[0, 1].map((copy) => (
                    <ul className={`${s.marqueeGroup} ${s.chipGroup}`} aria-hidden={copy === 1 || undefined} key={copy}>
                      {row.map(({ e, t: item }) => (
                        <li key={item}>
                          <span className={s.chip}>
                            <span className={h.chipEmoji} aria-hidden="true">
                              {e}
                            </span>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* BRIEF 2026-12-17: what to store, situations, process, cost factors, links */}
        <section className={`${s.section} ${s.wrap}`} id="what-to-store" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Personal storage Dubai</span>
              <h2>
                Furniture, boxes and <em>everyday belongings.</em>
              </h2>
            </div>
            <p>
              Running out of space at home, moving apartment or leaving Dubai for a while? We collect from your home,
              store your belongings and deliver them back when you need them, so you do not arrange transport yourself.
            </p>
          </div>
          <div className={s.miniGrid}>
            {[
              { t: "Furniture storage", b: "Sofas, beds, wardrobes, tables and cabinets kept safe through a move or renovation.", href: "/personal-storage-dubai/furniture-storage" },
              { t: "Household items", b: "Kitchen items, decor, clothes and suitcases, kept organised in storage." },
              { t: "Box storage", b: "Packed boxes of books, clothing, seasonal items and personal belongings." },
              { t: "Appliances", b: "Suitable household appliances. Ask us about preparation before collection." },
              { t: "Seasonal items", b: "Sports equipment and things you do not need all year." },
              { t: "Cars and vehicles", b: "Covered indoor car storage while you travel or between homes.", href: "/personal-storage-dubai/car-storage" },
            ].map(({ t: title, b, href }) =>
              href ? (
                <Link className={`${s.miniCard} ${s.miniLink}`} href={href} key={title}>
                  <div><b>{title}</b><small>{b}</small></div>
                  <span className={s.miniArrow} aria-hidden="true">→</span>
                </Link>
              ) : (
                <div className={s.miniCard} key={title}>
                  <div><b>{title}</b><small>{b}</small></div>
                </div>
              ),
            )}
          </div>

          <h3 className={s.miniHead}>Personal storage for your situation</h3>
          <div className={s.miniGrid}>
            {[
              { t: "During a home renovation", b: "Move furniture and belongings out of the work area until your home is ready." },
              { t: "Expats travelling abroad", b: "Leaving for a few months or longer? Keep what you plan to keep instead of selling it. See " , l: ["expat storage", "/personal-storage-dubai/expat-storage"] },
              { t: "Smaller apartments", b: "Free up space by storing extra furniture and things you rarely use." },
            ].map(({ t: title, b, l }) => (
              <div className={s.miniCard} key={title}>
                <div>
                  <b>{title}</b>
                  <small>
                    {b}
                    {l && <Link href={l[1]} style={{ color: "var(--accent)", fontWeight: 600 }}>{l[0]}</Link>}
                  </small>
                </div>
              </div>
            ))}
          </div>

          <h3 className={s.miniHead}>How personal storage works</h3>
          <ol className={s.stepper}>
            {[
              "Request a storage quotation.",
              "Share what you want to store and where we collect.",
              "Receive a recommended plan and an itemised quote.",
              "Confirm the collection date and any packing you need.",
              "We collect and store your belongings.",
              "Ask for delivery back whenever you need them.",
            ].map((step, i) => (
              <li className={s.stepperItem} key={step}>
                <span className={s.stepperDot}>{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <h3 className={s.miniHead}>What decides the cost</h3>
          <p className={s.splitBlurb}>
            The cost depends on the space your belongings use, how long you store them, and extras such as packing,
            collection and delivery. Everything is in your itemised quote before you commit. Read{" "}
            <Link href="/self-storage-dubai/prices" style={{ color: "var(--accent)", fontWeight: 600 }}>what affects storage prices in Dubai</Link>, or see our wider{" "}
            <Link href="/self-storage-dubai" style={{ color: "var(--accent)", fontWeight: 600 }}>self storage in Dubai</Link> service.
          </p>
          <div className={s.howCta}>
            <span>Get a personal storage quote in Dubai.</span>
            <Link className={`${s.btn} ${s.btnAccent}`} href="/get-quote">Get Your Free Quote →</Link>
          </div>
        </section>

        <RentBeforeAfter />

        <LandingReviews />

        {/* FAQ */}
        <section className={`${s.section} ${s.wrap}`} id="faq" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Good to know</span>
              <h2>
                FAQs: personal storage <em>in Dubai.</em>
              </h2>
            </div>
            <p>
              Have more questions? <Link href="/faq" style={{ color: "var(--accent)", fontWeight: 600 }}>View all FAQs →</Link>
            </p>
          </div>
          <FaqAccordion items={o?.faqs ?? personalFaqs} />
        </section>

        <CtaBand
          title="Ready to Free Up Space at Home?"
          blurb="Tell us what you want to store and get an itemised quote in a few minutes."
          ctaLabel="Get Your Free Quote"
          whatsAppLabel="WhatsApp Us"
          callLabel="Call Now"
        />

        <LandingConnect />
        <SeoExtraSections override={o} />
      </div>
    </>
  )
}

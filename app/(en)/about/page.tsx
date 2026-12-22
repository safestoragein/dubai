import Image from "next/image"
import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { CheckCircle2, Flag, Users, Award, Globe2 } from "lucide-react"
import SchemaScript from "@/components/schema-script"
import SiloBreadcrumb from "@/components/silo-breadcrumb"

import { manrope, sora } from "@/components/landing/fonts"
import { CtaBand } from "@/components/landing/page-hero"
import { LandingTrust } from "@/components/landing/landing-top"
import { env } from "@/lib/env"
import Link from "next/link"
import { LandingWhy } from "@/components/landing/landing-services"
import { LandingReviews } from "@/components/landing/landing-reviews"
import { LandingConnect } from "@/components/landing/landing-connect"
import { StoryReel } from "@/components/landing/story-reel"
import HomeReveal from "@/components/landing/home-reveal"
import fx from "@/components/about/about-fx.module.css"
import { MilestonesPlayer } from "@/components/landing/milestones-player"
import FaqAccordion from "@/components/landing/faq-accordion"
import p from "@/components/locations/location-landing.module.css"
import s from "@/components/landing/landing.module.css"

export const metadata: Metadata = {
  title: { absolute: "The UAE's Most Trusted Storage Partner | SafeStorage About Us" },
  description:
    "Trusted storage across the UAE since 2015. Secure, clean storage with hassle-free pickup and 24/7 support.",
  keywords:
    "Storage UAE, Storage Dubai, Self storage UAE, Business storage, Personal storage, Secure storage units, Furniture storage, Document storage, Household storage, Luggage storage, SafeStorage UAE, Storage pickup delivery, Inventory storage, Short term storage, Long term storage",
  openGraph: {
    images: [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage UAE" }],
    url: "https://safestorage.ae/about",
    siteName: "SafeStorage UAE",
    locale: "en_AE",
    type: "website",
  },
  alternates: {
    canonical: "https://safestorage.ae/about",
  },
}


const milestones = [
  { Icon: Flag, year: "2015", t: "SafeStorage founded", b: "A full-service, door-to-door storage model." },
  { Icon: Users, year: "2019", count: 10000, t: "10,000+ customers", b: "Bengaluru, Chennai, Hyderabad and Mumbai." },
  { Icon: Globe2, year: "2023", count: 50000, t: "50,000+ customers", b: "Network expanded to 16 cities across India & UAE." },
  { Icon: Award, year: "2026", count: 100000, t: "100,000+ customers", b: "Rated 4.9★ · 3M+ sq ft of managed space." },
]

const whoWeServe = [
  { e: "✈️", t: "Expats", b: "Flexible storage without long-term commitments." },
  { e: "🏠", t: "Families", b: "Space during renovations and moves." },
  { e: "🏢", t: "Businesses", b: "Scalable storage without warehouse overhead." },
  { e: "🎓", t: "Students", b: "Affordable storage over semester breaks." },
]

const aboutFaqs = [
  {
    q: "When was SafeStorage founded and who founded it?",
    a: "SafeStorage was founded in 2015 by Ramesh Madisetty to make storage effortless through a full-service, door-to-door model. It started in India and later launched in the UAE.",
  },
  {
    q: "How many customers has SafeStorage served globally?",
    a: "100,000+ customers worldwide — 10,000 by 2019 and 50,000 by 2023 — with a 4.9/5 average rating.",
  },
  {
    q: "What makes SafeStorage different from other UAE storage companies?",
    a: "We are full service: our team collects, packs, transports, stores and delivers. You pay only for the space your items use, with door-to-door pickup across the UAE.",
  },
  {
    q: "How much total storage space does SafeStorage manage globally?",
    a: "Over 3 million square feet across India and the UAE — enough scale to handle a few boxes or a full office clearance to the same standard.",
  },
  {
    q: "Does SafeStorage operate only in Dubai?",
    a: "No. We collect door to door across the UAE — Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah and Fujairah — and store everything at our secure Dubai facility.",
  },
]

// BreadcrumbList is emitted by SiloBreadcrumb from the trail it renders.
const aboutSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": "https://safestorage.ae/about#webpage",
    name: "About SafeStorage UAE — The UAE's Most Trusted Storage Partner",
    description: "Learn about SafeStorage UAE — serving the UAE since 2015 with secure storage, 24/7 security, and door-to-door service. 100,000+ customers trust us worldwide.",
    url: "https://safestorage.ae/about",
    isPartOf: { "@id": "https://safestorage.ae/#website" },
    mainEntity: { "@id": "https://safestorage.ae/#organization" },
    inLanguage: "en-AE",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: aboutFaqs.slice(0, 5).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
]

export default function AboutPage() {
  return (
    <>
      <SiloBreadcrumb trail={[{ name: "Home", href: "/" }, { name: "About" }]} />
      <SchemaScript schema={aboutSchemas} />

      <div className={`${s.page} ${sora.variable} ${manrope.variable}`}>
        {/* hero — copy left, the owner's photo right (owner, 2026-09-22) */}
        <section className={`${s.hero} ${s.wrap} ${p.split2}`}>
          <div className={p.split2Inner}>
            <div className={`${s.heroContent} ${p.split2Copy}`}>
              <span className={s.heroTag}>About SafeStorage</span>
              <h1>
                The UAE&apos;s Most Trusted <br className={s.mBreakDesk} />
                <em>Storage Partner Since 2015</em>
              </h1>
              <p>
                Not just a storage facility — your trusted partner in keeping your belongings safe, secure
                and within reach.
              </p>
              <div className={s.heroCta}>
                <Link className={`${s.btn} ${s.btnAccent}`} href="/get-quote">
                  Get a Free Quote →
                </Link>
                <a className={`${s.btn} ${s.btnGhost} ${s.btnPhone}`} href={env.PHONE_LINK}>
                  <span className={s.phIco}>📞</span> Call +971505773388
                </a>
              </div>
            </div>
            <div className={p.split2Photo} style={{ aspectRatio: "1677 / 938" }}>
              {/* priority: this hero photo is the page's LCP element (lazy-loading it pushed mobile LCP to 4-7 s) */}
              <Image
                priority
                src="/landing/about-photo.webp"
                alt="The SafeStorage UAE team packing and loading a customer's home"
                width={1400}
                height={783}
                sizes="(max-width: 900px) 94vw, 50vw"
                quality={85}
              />
              <div className={s.heroRating}>
                <strong>4.9★</strong>
                <span>11,000+ Google reviews worldwide</span>
              </div>
            </div>
          </div>
        </section>

        <LandingTrust uae />

        {/* OUR STORY — played as a three-chapter reel */}
        <section className={`${s.section} ${s.wrap}`} id="story">
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Our story</span>
              <h2>
                Redefining storage, <em>one customer at a time.</em>
              </h2>
            </div>
            <p>A story built on trust, flexibility and uncompromising security.</p>
          </div>
          <StoryReel />
        </section>

        {/* JOURNEY */}
        <section className={`${s.section} ${s.wrap}`} id="journey" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Our journey</span>
              <h2>
                Key milestones <em>in our growth.</em>
              </h2>
            </div>
            <p>From a single idea in 2015 to 100,000+ customers across India and the UAE.</p>
          </div>
          <MilestonesPlayer>
            <ol className={s.milestones}>
              {milestones.map(({ Icon, year, count, t: title, b }, i) => (
                <li className={s.milestone} key={year} style={{ ["--i" as string]: i }}>
                  <span className={s.milestoneDot} aria-hidden="true">
                    <Icon />
                  </span>
                  <span className={s.milestoneYear}>{year}</span>
                  {count ? (
                    <b>
                      <span data-count={count} data-delay={i * 800 + 200}>
                        {title.split(" ")[0]}
                      </span>{" "}
                      {title.split(" ").slice(1).join(" ")}
                    </b>
                  ) : (
                    <b>{title}</b>
                  )}
                  <small>{b}</small>
                </li>
              ))}
            </ol>
          </MilestonesPlayer>
        </section>

        {/* WHO WE SERVE */}
        <section className={`${s.section} ${s.wrap}`} id="commitment" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Our commitment</span>
              <h2>
                Built for <em>everyone in the UAE.</em>
              </h2>
            </div>
            <p>
              200+ nationalities, very different needs — and the same secure storage, door-to-door pickup and
              dedicated service for every customer.
            </p>
          </div>
          <HomeReveal className={`${s.miniGrid} ${fx.cards}`}>
            {whoWeServe.map(({ e, t: title, b }, i) => (
              <div className={s.miniCard} key={title} style={{ ["--i" as string]: i } as CSSProperties}>
                <span className={p.bigEmoji} aria-hidden="true">
                  {e}
                </span>
                <div>
                  <b>{title}</b>
                  <small>{b}</small>
                </div>
              </div>
            ))}
          </HomeReveal>
          <div className={s.miniFacts}>
            <span><CheckCircle2 aria-hidden="true" /> Never lift a heavy box</span>
            <span><CheckCircle2 aria-hidden="true" /> Never rent a van</span>
            <span><CheckCircle2 aria-hidden="true" /> No facility visit needed</span>
            <span><CheckCircle2 aria-hidden="true" /> Returned on demand</span>
          </div>
        </section>

        <LandingWhy uae />

        <LandingReviews />

        {/* FAQ */}
        <section className={`${s.section} ${s.wrap}`} id="faq" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Good to know</span>
              <h2>
                About <em>SafeStorage UAE.</em>
              </h2>
            </div>
            <p>Our company, history, standards, and what makes us different.</p>
          </div>
          <FaqAccordion items={aboutFaqs} />
        </section>

        <CtaBand
          title="Ready to store with SafeStorage?"
          blurb="Join 100,000+ customers worldwide. Get your personalised quote in 2 minutes."
          ctaLabel="Get a Free Quote"
          whatsAppLabel="WhatsApp Us"
          callLabel="Call Now"
        />

        <LandingConnect uae />
      </div>
    </>
  )
}

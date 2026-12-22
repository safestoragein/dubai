import type { CSSProperties } from "react"
import type { LucideIcon } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { preload } from "react-dom"
import p from "@/components/locations/location-landing.module.css"
import { env } from "@/lib/env"
import s from "./landing.module.css"

/* ------------------------------------------------------------------ *
 * HERO — comp section 1
 * Copy is the site's own: headline and paragraph carried over from the
 * previous hero-section-quote, phone number from lib/env.
 * ------------------------------------------------------------------ */
/** The home hero: the owner's drawn Dubai skyline is back (owner, 2026-09-22),
 *  with the page's own copy over it — headline, slogan, paragraph, both buttons
 *  and the rating card are live text again. */
const HERO_IMAGE = "/landing/hero-dubai-skyline.jpg"

export function LandingHero({ h1, uae = false }: { h1?: string; uae?: boolean } = {}) {
  // The skyline is a CSS background (--hero-img) and is the page's LCP element, so
  // the browser would only find it after the stylesheet loads. Preloading it with
  // high priority starts the download with the HTML.
  preload(HERO_IMAGE, { as: "image", fetchPriority: "high" })
  return (
    <section className={`${s.hero} ${s.heroBleed}`}>
      <div
        className={s.heroInner}
        style={{ ["--hero-img" as string]: `url("${HERO_IMAGE}")` } as CSSProperties}
      >
        <div className={s.heroContent}>
          <span className={s.heroTag}>Serving Globally Since 2015</span>
          {h1 ? (
            <h1>{h1}</h1>
          ) : (
            <h1>
              {uae ? <>The UAE&apos;s Most Trusted</> : <>Dubai&apos;s Most Trusted</>} <em>Storage Partner</em>
            </h1>
          )}
          <div className={s.heroSlogan}>For anything you care..!</div>
          {/* Kept to two lines on desktop: the detail this used to carry (no truck
              rental, no heavy lifting, carton-to-villa) is covered by the steps
              and the Why band further down. */}
          <p>
            {uae
              ? "Door-to-door pickup and delivery across the UAE, stored at our secure Dubai facility. Clean storage with no lock-in."
              : "Door-to-door pickup and delivery across Dubai. Secure, clean storage with no lock-in."}
          </p>
          <div className={s.heroCta}>
            <Link className={`${s.btn} ${s.btnAccent}`} href="/get-quote">
              Get Your Free Quote in 2 Minutes →
            </Link>
            <a className={`${s.btn} ${s.btnGhost} ${s.btnPhone}`} href={env.PHONE_LINK}>
              <span className={s.phIco}>📞</span> Call: 050-577-3388
            </a>
          </div>
        </div>
        <div className={s.heroRating}>
          <strong>4.9★</strong>
          <span>11,000+ Google reviews worldwide</span>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * TRUST STRIP — comp section 2
 * Same five badges as the old trust-badges component, unchanged values.
 * ------------------------------------------------------------------ */
const badges = (uae: boolean) => [
  { icon: "⭐", tone: s.tGold, value: s.vGold, v: "4.9/5", label: "Google Rating", sub: "11,000+ reviews worldwide" },
  { icon: "🎖️", tone: s.tOrange, value: s.vOrange, v: "10+", label: "Years Global Experience", sub: "Since 2015" },
  { icon: "🛡️", tone: s.tBlue, value: s.vBlue, v: "100,000+", label: "Happy Customers", sub: "Homes & businesses" },
  { icon: "🚚", tone: s.tPurple, value: s.vPurple, v: "Door-to-Door", label: "Pickup & Delivery", sub: uae ? "Across the UAE" : "Within Dubai" },
  { icon: "🕑", tone: s.tOrange, value: s.vOrange, v: "15 Min", label: "Average Response", sub: "Quick support guarantee" },
  { icon: "🌡️", tone: s.tGreen, value: s.vGreen, v: "Climate Controlled", label: "Indoor Units", sub: "Standard on every booking" },
]

export function LandingTrust({ uae = false }: { uae?: boolean } = {}) {
  return (
    <section className={s.wrap}>
      <div className={s.trust}>
        {badges(uae).map((b) => (
          <div className={s.trustItem} key={b.label}>
            <div className={`${s.trustIcon} ${b.tone}`} aria-hidden="true">
              {b.icon}
            </div>
            <strong className={b.value}>{b.v}</strong>
            <b>{b.label}</b>
            <small>{b.sub}</small>
          </div>
        ))}
      </div>
      <p className={s.scrollHint}>Swipe for more →</p>
      <hr className={s.trustRule} />
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * SPLIT HERO — the home hero's look (light wash from the left, copy
 * left-aligned, rating card top right) with a page's own photo and copy.
 * ------------------------------------------------------------------ */
export function SplitHero({
  eyebrow,
  title,
  titleAccent,
  blurb,
  image,
  imagePosition = "center",
  stats,
  ctaLabel = "Get Your Free Quote",
  ctaHref = "/get-quote",
  phoneLabel = "Call: 050-577-3388",
  side = false,
}: {
  eyebrow?: string
  title: string
  titleAccent?: string
  blurb: string
  image: string
  imagePosition?: string
  stats?: { Icon: LucideIcon; label: string }[]
  ctaLabel?: string
  ctaHref?: string
  phoneLabel?: string
  /** picture beside the copy, in its own card, rather than behind it */
  side?: boolean
}) {
  const style = {
    "--hero-img": `url("${image}")`,
    backgroundPosition: imagePosition,
  } as CSSProperties

  const copy = (
    <>
      {eyebrow ? <span className={s.heroTag}>{eyebrow}</span> : null}
      <h1>
        {title}
        {titleAccent ? (
          <>
            {" "}
            <br className={s.mBreakDesk} />
            <em>{titleAccent}</em>
          </>
        ) : null}
      </h1>
      <p>{blurb}</p>
      <div className={s.heroCta}>
        <Link className={`${s.btn} ${s.btnAccent}`} href={ctaHref}>
          {ctaLabel} →
        </Link>
        <a className={`${s.btn} ${s.btnGhost} ${s.btnPhone}`} href={env.PHONE_LINK}>
          <span className={s.phIco}>📞</span> {phoneLabel}
        </a>
      </div>
      {stats?.length ? (
        <div className={s.heroSplitStats}>
          {stats.map(({ Icon, label }) => (
            <span key={label}>
              <Icon strokeWidth={2} aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </>
  )

  if (side) {
    return (
      <section className={`${s.hero} ${s.wrap} ${p.split2}`}>
        <div className={p.split2Inner}>
          <div className={`${s.heroContent} ${p.split2Copy} ${p.split2Tight}`}>{copy}</div>
          <div className={p.split2Photo} style={{ aspectRatio: "1730 / 909" }}>
            <Image
              src={image}
              alt=""
              width={1400}
              height={736}
              sizes="(max-width: 900px) 94vw, 50vw"
              style={{ objectPosition: imagePosition }}
              priority
            />
            <div className={s.heroRating}>
              <strong>4.9★</strong>
              <span>11,000+ Google reviews worldwide</span>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // The photo is a CSS background and the LCP element, so preload it (as LandingHero does).
  preload(image, { as: "image", fetchPriority: "high" })
  return (
    <section className={`${s.hero} ${s.heroBleed} ${s.heroSplit}`}>
      <div className={s.heroInner} style={style}>
        <div className={s.heroContent}>
          {eyebrow ? <span className={s.heroTag}>{eyebrow}</span> : null}
          <h1>
            {title}
            {titleAccent ? (
              <>
                {" "}
                <br className={s.mBreakDesk} />
                <em>{titleAccent}</em>
              </>
            ) : null}
          </h1>
          <p>{blurb}</p>
          <div className={s.heroCta}>
            <Link className={`${s.btn} ${s.btnAccent}`} href={ctaHref}>
              {ctaLabel} →
            </Link>
            <a className={`${s.btn} ${s.btnGhost} ${s.btnPhone}`} href={env.PHONE_LINK}>
              <span className={s.phIco}>📞</span> {phoneLabel}
            </a>
          </div>
          {stats?.length ? (
            <div className={s.heroSplitStats}>
              {stats.map(({ Icon, label }) => (
                <span key={label}>
                  <Icon strokeWidth={2} aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <div className={s.heroRating}>
          <strong>4.9★</strong>
          <span>11,000+ Google reviews worldwide</span>
        </div>
      </div>
    </section>
  )
}

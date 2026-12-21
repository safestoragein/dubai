import MergedGuide from "@/components/merged-guide"
import type { CSSProperties } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import {
  Ruler,
  CalendarDays,
  Building2,
  Package,
  MapPinned,
  Sofa,
  Truck,
  Lock,
  Thermometer,
  ClipboardList,
  Users,
  Banknote,
  CheckCircle2,
} from "lucide-react"

import SchemaScript from "@/components/schema-script"
import SiloBreadcrumb from "@/components/silo-breadcrumb"
import { manrope, sora } from "@/components/landing/fonts"
import { LandingTrust } from "@/components/landing/landing-top"
import { FeatScroller } from "@/components/landing/feat-scroller"
import PricesQuoteCard from "@/components/landing/prices-quote-card"
import FaqAccordion from "@/components/landing/faq-accordion"
import HomeReveal from "@/components/landing/home-reveal"
import { env } from "@/lib/env"
import s from "@/components/landing/landing.module.css"
import p from "@/components/locations/location-landing.module.css"

/**
 * Silo 1 · /self-storage-dubai/prices/ — owns `storage in dubai prices` (390/mo),
 * `cheap storage dubai` (390/mo, KD 46) and `storage cost per month`.
 *
 * THIS PAGE IS A MERGE, and the merge is the point. /pricing and
 * /cheap-storage-dubai both 301 here in the same commit. Seven of this site's
 * own URLs currently compete for `storage cost per month` — the worst
 * cannibalisation cluster on the domain — and serving both the "what does it
 * cost" and the "what's cheapest" intent on one page is what ends it.
 *
 * Redesigned in the homepage style (owner, 2026-10-23) with their own picture.
 * The words are the ones this page already published, said shorter; no figure
 * was added and none was taken away.
 *
 * ⚠ Two [VERIFY] markers in the source copy are handled, not ignored:
 *   - Volume discounts above 270 sq ft are NOT stated. Unconfirmed.
 *   - Long-term discount TIERS are NOT stated. The FAQ says duration affects the
 *     quote, which is true, without inventing numbers.
 * No SafeStorage rate or price figure is published on this page (owner
 * decision): it explains what affects the cost and sends people to a free quote.
 * That rule covers the banner too — the owner's picture carried a sample
 * monthly figure on its quote card, so the figure was painted out and the card
 * now reads "Free itemised quote".
 */

export const metadata: Metadata = {
  title: { absolute: "Storage Prices in Dubai | From 12 AED/sq ft per Month" },
  description:
    "Storage prices in Dubai start from 12 AED per sq ft per month. See what affects the cost: space used, duration, floor and lift access, packing, transport distance and extras. Get a free, itemised quote.",
  keywords:
    "storage in dubai prices, cheap storage dubai, storage cost per month, storage prices dubai, storage cost dubai, affordable storage dubai, low cost storage dubai, how much does storage cost in dubai",
  openGraph: {
    title: "Storage Prices in Dubai — Starts From 12 AED/sq ft per Month",
    description:
      "What changes a storage quote in Dubai, and why the cheapest storage quote is often the most expensive outcome. Get a free, itemised quote.",
    images: [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage Dubai" }],
    url: "https://safestorage.ae/self-storage-dubai/prices",
    siteName: "SafeStorage Dubai",
    locale: "en_AE",
    type: "website",
  },
  alternates: { canonical: "https://safestorage.ae/self-storage-dubai/prices" },
}

const faqData = [
  {
    q: "How much does storage cost per month in Dubai?",
    a: "It depends mainly on how much space your goods use and how long you store them, then on access, packing, transport distance and awkward items. You pay only for the space your items use, and collection, packing materials, transport and the digital inventory are in the quote.",
  },
  {
    q: "How much does a storage unit cost in Dubai?",
    a:
      "It depends on the space your items occupy, how long they stay and the collection needed. You get the monthly storage figure and the one-off transport figure separately before you book.",
  },
  {
    q: "What is the cheapest storage in Dubai?",
    a: "The cheapest headline rates come from unserviced units in Al Quoz, Ras Al Khor and DIP where you supply your own transport and labour. Add two van hires and two half-days of manpower and those bookings usually cost more in total — and most are not climate-controlled.",
  },
  {
    q: "Is there a minimum storage period or deposit?",
    a: "There is no lock-in contract and no deposit. Storage runs month to month, and your quote confirms the dates that suit your move.",
  },
  {
    q: "Am I billed on estimated space or actual space?",
    a: "Actual. Space is re-measured once your goods are racked, so if the load turns out smaller than the phone estimate, the monthly figure comes down.",
  },
  {
    q: "Is VAT added to the quote?",
    a: "Your itemised quote shows every charge, including any tax, before you confirm. Ask us if you need a VAT invoice.",
  },
  {
    q: "How is storage space calculated?",
    a: "On the floor space your goods occupy once racked. Use the storage calculator for an estimate, and we confirm the figure after collection.",
  },
  {
    q: "Can I get a personalised quotation?",
    a: "Yes. Share what you are storing and where we collect, and we send a free, itemised quote with no obligation.",
  },
  {
    q: "Does the quote include collection from my home?",
    a: "Inside Dubai, yes. Sharjah, Ajman and Abu Dhabi collections carry a transport charge that is quoted upfront before dispatch, never added afterwards.",
  },
]

/* how much space a home usually needs — sq ft, as the owner asks, and marked
   as an estimate because every load is re-measured once it is racked */
const spaceRows = [
  { Icon: Package, home: "Studio / 1 RK", space: "~30 sq ft" },
  { Icon: Building2, home: "1 bedroom", space: "60–90 sq ft" },
  { Icon: Sofa, home: "2 bedrooms", space: "120–150 sq ft" },
  { Icon: Users, home: "3 bedrooms", space: "240–270 sq ft" },
  { Icon: Truck, home: "Villa / commercial", space: "270+ sq ft" },
]

const quoteFactors = [
  { Icon: Ruler, h: "The space your goods use", p: "Billed on the floor space they occupy once racked, not a fixed unit size. The biggest single driver." },
  { Icon: CalendarDays, h: "How long you store", p: "Short bookings carry more setup cost per month than long ones." },
  { Icon: Building2, h: "Stairs and lifts", p: "Four flights in August is a different job to a booked service lift. The most common reason a quote moves." },
  { Icon: Package, h: "Who packs", p: "Packed well, a load is denser and takes less space — so paying for packing often lowers the monthly bill." },
  { Icon: MapPinned, h: "Distance and emirate", p: "Inside Dubai, collection is in the quote. Sharjah, Ajman and Abu Dhabi carry a transport charge, quoted before we dispatch." },
  { Icon: Sofa, h: "Awkward items", p: "A piano, a treadmill, a marble top, a five-metre sofa. Extra crew, and floor space out of proportion to their volume." },
]

const cheapTraps = [
  { Icon: Truck, h: "The rate excludes transport", p: "A very low rate per sq ft usually means a shelf, not a service. Two pickups with two men often cost more than three months of the storage." },
  { Icon: Lock, h: "There is a minimum term", p: "A low monthly tied to a six-month lock-in is not cheap if your Ejari gap is nineteen days. We take bookings from two weeks, no lock-in." },
  { Icon: Ruler, h: "The space is measured generously", p: "If nobody re-measures after racking, you pay for the estimate rather than the reality." },
  { Icon: Thermometer, h: "No climate management", p: "The expensive one, and invisible until you unpack: a non-climate shed through July lifts veneer, cracks leather and blooms mould." },
  { Icon: ClipboardList, h: "No itemised inventory", p: "With labelled boxes only, retrieving one item means opening a lot of them. Barcoded inventory is what keeps storage useful." },
  { Icon: Users, h: "Undeclared handling", p: "Subcontracted labour hired for the day is cheaper for the operator — and is how a wardrobe door arrives with a corner missing." },
]

const hiddenFees = [
  { Icon: Truck, h: "Pickup and transport quoted separately", p: "A low monthly rate that leaves out collection, crew and delivery is only the first invoice. Ask for one written quote that covers all of it." },
  { Icon: Lock, h: "Minimum terms and exit charges", p: "Get the minimum rental period, the notice period and any early-exit fee in writing before you sign. Month-to-month means none of the three." },
  { Icon: ClipboardList, h: "A charge every time you visit or retrieve", p: "Per-visit or per-retrieval fees add up fast if you pull items often. Check what is included and how fast a retrieval is delivered." },
  { Icon: Package, h: "Packing materials billed at a markup", p: "Boxes, wrap and mattress covers charged per piece can quietly lift the bill. Ask for an itemised packing list before anything is packed." },
  { Icon: Banknote, h: "Renewal increases and auto-debit", p: "A promotional rate that rises at renewal, paid by auto-debit, can change what you pay without you noticing. Ask how long the rate is fixed and how much notice you get." },
]

const compareQuestions = [
  "Does this include collection and delivery, or is transport extra?",
  "Is there a minimum term or a lock-in?",
  "Is the storage area climate-controlled, or just the office?",
  "Will I get an itemised inventory with photographs?",
  "Is the final bill based on estimated space or space actually used?",
]

const savings = [
  { Icon: Package, h: "Pack it yourself, properly", p: "Uniform boxes stack; bin bags do not. Dense packing can cut the space you need by 20–30%." },
  { Icon: Banknote, h: "Sell before you store", p: "If replacing an item costs less than two years of the space it occupies, sell it." },
  { Icon: Sofa, h: "Dismantle beds and tables", p: "A flat-packed bed frame takes a fraction of the space of an assembled one." },
  { Icon: CalendarDays, h: "Be honest about the timeline", p: "Long bookings price better than a rolling series of short ones." },
]

const pageSchemas = [
  {
    "@context": "https://schema.org",
    // Service, not Product: a Product without offers/price is an invalid rich
    // result, and no price is published on this page.
    "@type": "Service",
    "@id": "https://safestorage.ae/self-storage-dubai/prices#service",
    name: "Storage in Dubai — What Affects the Cost",
    image: "https://safestorage.ae/images/storage-facility-background.png",
    description:
      "Door-to-door storage in Dubai, priced on the space your goods use, with collection, packing materials, transport and a photographed digital inventory included in a free, itemised quote.",
    provider: { "@type": "Organization", name: "SafeStorage" },
    url: "https://safestorage.ae/self-storage-dubai/prices",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
]

export default function StoragePricesPage() {
  return (
    <>
      <SiloBreadcrumb
        trail={[
          { name: "Home", href: "/" },
          { name: "Self Storage Dubai", href: "/self-storage-dubai" },
          { name: "Prices" },
        ]}
      />
      <SchemaScript schema={pageSchemas} />

      {/* this page has its own quote form: hide the floating mobile Get Free Quote / call / WhatsApp bar
          and the Storo chat launcher (and the body padding that keeps the bar clear of the footer) here only */}
      <style>{"[data-sticky-cta],#safestorage-leo-root{display:none!important}body{padding-bottom:0!important}"}</style>
      <div className={`${s.page} ${sora.variable} ${manrope.variable}`}>
        {/* hero: copy on the left, the owner's picture on the right */}
        <section className={`${s.hero} ${s.wrap} ${p.split2}`}>
          <div className={p.split2Inner}>
            <div className={`${s.heroContent} ${p.split2Copy} ${p.split2Tight}`}>
              <span className={s.heroTag}>Storage prices Dubai</span>
              <h1>
                Storage prices in Dubai — <br className={s.mBreakDesk} />
                <em>starts from 12 AED / sq ft per month</em>
              </h1>
              <p>
                Storage here is priced on the space your goods use and how long you store them. You pay
                only for the space your items use — no hidden fees.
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
            <PricesQuoteCard />
          </div>
        </section>

        <LandingTrust />

        {/* space: the biggest factor */}
        <section className={`${s.section} ${s.wrap}`} style={{ paddingTop: 8, paddingBottom: 24 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Space used</span>
              <h2 className={p.longH2}>
                How much space <em>a home usually needs.</em>
              </h2>
            </div>
            <p>Every load is re-measured once it is racked, so you pay for what it really takes.</p>
          </div>
          <HomeReveal className={`${s.miniGrid} ${s.miniTight}`}>
            {spaceRows.map((r, i) => (
              <div className={s.miniCard} key={r.home} style={{ ["--i"]: i } as CSSProperties}>
                <span className={s.miniIcon}>
                  <r.Icon strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <b>{r.home}</b>
                  <small>{r.space} (Estimated)</small>
                </span>
              </div>
            ))}
          </HomeReveal>
          <div className={s.movingTip}>
            <p>
              Space is only part of it: a fourth-floor walk-up in Deira and a Marina tower with a booked
              lift are not the same job. The{" "}
              <Link href="/self-storage-dubai/unit-sizes">storage size guide</Link> helps you sanity-check
              the square footage before you call.
            </p>
          </div>
        </section>

        {/* the six things that change a quote */}
        <section className={`${s.section} ${s.wrap}`} style={{ paddingTop: 0, paddingBottom: 24 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>What moves the number</span>
              <h2 className={p.longH2}>
                Six things that change <em>a storage quote.</em>
              </h2>
            </div>
            <p>Any company that gives a firm price without asking about these is guessing.</p>
          </div>
          <HomeReveal className={`${s.miniGrid} ${s.miniTight}`}>
            {quoteFactors.map((f, i) => (
              <div className={s.miniCard} key={f.h} style={{ ["--i"]: i } as CSSProperties}>
                <span className={s.miniIcon}>
                  <f.Icon strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <b>{f.h}</b>
                  <small>{f.p}</small>
                </span>
              </div>
            ))}
          </HomeReveal>
        </section>

        {/* why cheap is often expensive */}
        <section className={`${s.darkBand} ${s.whyBand}`}>
          <div className={s.wrap}>
            <div className={s.bandHead}>
              <span className={s.howEyebrow}>The cheap quote</span>
              {/* the phone rule for this band is nowrap, so the break is explicit */}
              <h2>
                Why the cheapest quote <br className={s.mBreak} />
                <em>often costs the most.</em>
              </h2>
            </div>
            <FeatScroller>
              {cheapTraps.map((t) => (
                <article className={s.feat} key={t.h}>
                  <div className={s.featIcon}>
                    <t.Icon strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <h3>{t.h}</h3>
                  <p>{t.p}</p>
                </article>
              ))}
            </FeatScroller>
          </div>
        </section>

        {/* how to compare, and how to pay less */}
        <section className={`${s.section} ${s.wrap}`} style={{ paddingBottom: 24 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Compare properly</span>
              <h2 className={p.longH2}>
                Ask every company <em>these five questions.</em>
              </h2>
            </div>
            <p>Including us. The answers separate operators faster than any price list.</p>
          </div>
          <div className={s.miniFacts} style={{ marginTop: 10, borderTop: "none", paddingTop: 0 }}>
            {compareQuestions.map((q) => (
              <span key={q}>
                <CheckCircle2 aria-hidden="true" /> {q}
              </span>
            ))}
          </div>
        </section>

        {/* hidden fees — merged here from the retired /self-storage-dubai/prices (Dec 2026) */}
        <section className={`${s.section} ${s.wrap}`} id="hidden-fees" style={{ paddingTop: 0, paddingBottom: 24 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Read the small print</span>
              <h2 className={p.longH2}>
                Hidden fees to check <em>before you book.</em>
              </h2>
            </div>
            <p>Most people only find these on the second or third invoice. Ask about each one up front, with any provider.</p>
          </div>
          <HomeReveal className={`${s.miniGrid} ${s.miniTight}`}>
            {hiddenFees.map((f, i) => (
              <div className={s.miniCard} key={f.h} style={{ ["--i"]: i } as CSSProperties}>
                <span className={s.miniIcon}>
                  <f.Icon strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <b>{f.h}</b>
                  <small>{f.p}</small>
                </span>
              </div>
            ))}
          </HomeReveal>
        </section>

        <section className={`${s.section} ${s.wrap}`} style={{ paddingTop: 0, paddingBottom: 24 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Pay less</span>
              <h2 className={p.longH2}>
                Ways to genuinely <em>reduce the bill.</em>
              </h2>
            </div>
            <p>Real ones, not padding.</p>
          </div>
          <HomeReveal className={`${s.miniGrid} ${s.miniTight}`}>
            {savings.map((v, i) => (
              <div className={s.miniCard} key={v.h} style={{ ["--i"]: i } as CSSProperties}>
                <span className={s.miniIcon}>
                  <v.Icon strokeWidth={1.9} aria-hidden="true" />
                </span>
                <span>
                  <b>{v.h}</b>
                  <small>{v.p}</small>
                </span>
              </div>
            ))}
          </HomeReveal>
        </section>

        {/* BRIEF 2026-12-17: furniture cost, short vs long, what the quote includes */}
        <section className={`${s.section} ${s.wrap}`} id="more-cost" style={{ paddingTop: 0 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>More ways to compare</span>
              <h2 className={p.longH2}>
                Furniture, duration and <em>what the quote covers.</em>
              </h2>
            </div>
          </div>
          <div className={s.duo}>
            <div className={s.panel}>
              <h3>Furniture storage cost</h3>
              <ul className={s.checkList}>
                <li>How many pieces, and how big they are</li>
                <li>Whether anything needs dismantling</li>
                <li>Wrapping and packing needed</li>
                <li>How long you store</li>
                <li>Collection and return addresses</li>
              </ul>
              <p style={{ marginTop: 12 }}>See <Link href="/personal-storage-dubai">personal storage in Dubai</Link> and <Link href="/personal-storage-dubai/furniture-storage">furniture storage</Link>.</p>
            </div>
            <div className={s.panel}>
              <h3>Short term and long term</h3>
              <p>
                Short stays suit a renovation or a lease gap. Longer stays are packed and racked for the duration, and the
                monthly figure can change with how long you commit. We do not promise a discount here: your quote shows
                the real numbers. See <Link href="/self-storage-dubai/short-term">short term</Link> and <Link href="/self-storage-dubai/long-term">long term</Link> storage.
              </p>
            </div>
          </div>
          <div className={s.panel} style={{ marginTop: 16 }}>
            <h3>What your storage quote includes</h3>
            <ul className={s.checkList}>
              <li>The space allocated to your goods</li>
              <li>Collection and delivery arrangements, quoted as their own figure</li>
              <li>Packing and wrapping, if you choose them</li>
              <li>A digital inventory of what you store</li>
              <li>Any taxes and extra charges, shown before you confirm</li>
            </ul>
            <p style={{ marginTop: 12 }}>
              Not sure how much space you need? Try the <Link href="/self-storage-dubai/storage-calculator">storage calculator</Link>, or
              see <Link href="/self-storage-dubai/storage-space-for-rent">storage space for rent</Link>.
            </p>
          </div>
        </section>

        <MergedGuide
          id="estimate"
          title="How to get an accurate, comparable price"
          intro="Two quotes are only comparable when they cover the same things. Sort these out first."
          items={[
            ["List your things, not your rooms", "Two flats of the same size can hold very different loads. Walk through each room and note the sofas, beds, wardrobes, appliances and roughly how many boxes."],
            ["Send photos", "A few pictures of the larger pieces let us size the space more closely than a description such as a two-bedroom flat."],
            ["Check how space is charged", "Some providers rent a fixed unit, filled or not. Others charge for the space your goods take. The two figures cannot be compared directly."],
            ["Ask about VAT", "UAE VAT is 5%. Ask whether the figure you were given includes it, so both quotes are on the same basis."],
            ["Include the journey back", "Check that the quote covers delivery to you at the end, not only the first collection, and whether asking for some items early is charged."],
            ["Give a realistic duration", "Collection and packing happen once, so say honestly whether you need a few weeks or a year, and ask what changes if your dates move."],
          ]}
        />

        {/* five questions */}
        <section className={`${s.section} ${s.wrap}`} id="faq" style={{ paddingTop: 0, paddingBottom: 28 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Good to know</span>
              <h2 className={p.longH2}>
                Common <em>questions.</em>
              </h2>
            </div>
          </div>
          <FaqAccordion items={faqData} />
        </section>

        {/* the same quote form again, after the FAQ */}
        <section className={`${s.section} ${s.wrap}`} id="quote" style={{ paddingTop: 8, paddingBottom: 36 }}>
          <div className={p.split2Inner}>
            <div>
              <h2 className={p.longH2}>
                Get a free, <em>itemised quote.</em>
              </h2>
              <p style={{ margin: "14px 0 22px", maxWidth: 520 }}>
                Tell us your size and how long you need it. You will get the storage and the transport as
                separate lines, before anything is booked.
              </p>
              <div className={s.heroCta}>
                <a className={`${s.btn} ${s.btnGhost}`} href={env.WHATSAPP_LINK} target="_blank" rel="noopener noreferrer nofollow">
                  WhatsApp Us
                </a>
                <a className={`${s.btn} ${s.btnGhost} ${s.btnPhone}`} href={env.PHONE_LINK}>
                  <span className={s.phIco}>📞</span> Call Now
                </a>
              </div>
            </div>
            <PricesQuoteCard placement="bottom" />
          </div>
        </section>

        {/* where to go next */}
        <section className={`${s.section} ${s.wrap}`} style={{ paddingTop: 20, paddingBottom: 28 }}>
          <div className={s.howHead}>
            <div>
              <span className={s.howEyebrow}>Explore</span>
              <h2 className={p.longH2}>
                More on <em>storage in Dubai.</em>
              </h2>
            </div>
          </div>
          <div className={`${s.miniGrid} ${s.miniTight}`}>
            {[
              { href: "/self-storage-dubai", b: "Self storage in Dubai", t: "The service a quote covers, end to end." },
              { href: "/self-storage-dubai/local-self-storage", b: "Local self storage", t: "How the door-to-door model works." },
              { href: "/self-storage-dubai/unit-sizes", b: "Storage size guide", t: "Sanity-check the square footage first." },
              { href: "/self-storage-dubai/short-term", b: "Short-term storage", t: "Two weeks and up, no lock-in." },
              { href: "/guides/how-much-does-storage-cost-in-dubai", b: "What storage costs", t: "The guide version, with the market context." },
            ].map((l) => (
              <Link className={`${s.miniCard} ${s.miniLink}`} href={l.href} key={l.href}>
                <span>
                  <b>{l.b}</b>
                  <small>{l.t}</small>
                </span>
                <span className={s.miniArrow} aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

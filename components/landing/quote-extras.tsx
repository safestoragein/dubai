import { Award, Bug, CalendarDays, Check, Clock, Lock, Package, ShieldCheck, Star, Truck, Users, X } from "lucide-react"
import { manrope, sora } from "@/components/landing/fonts"
import s from "@/components/landing/landing.module.css"
import q from "@/components/landing/storage-quote.module.css"

/**
 * Sections lifted from /storage-quote for the city landing pages that use the quote hero
 * (LandingSiloPage `quoteForm`): the proof strip under the hero and the "SafeStorage vs a
 * traditional warehouse" table. Same figures and wording as /storage-quote. No prices.
 */
const FACTS = [
  { Icon: Star, v: "4.9 / 5", l: "Google rating globally", s: "10,000+ reviews" },
  { Icon: Users, v: "100,000+", l: "Happy customers", s: "Homes & businesses worldwide" },
  { Icon: Award, v: "10+ years", l: "Of experience", s: "Serving customers since 2015" },
  { Icon: Clock, v: "15 min", l: "Average response", s: "Quick support guarantee" },
]

const COMPARE = [
  { Icon: Lock, t: "Security", us: "24/7 CCTV + Biometric + Barcode", them: "Lock & key only" },
  { Icon: Bug, t: "Pest Control", us: "Regular fumigation included", them: "Rarely done" },
  { Icon: Truck, t: "Pickup & Delivery", us: "Hassle-free door-to-door service", them: "Self-transport" },
  { Icon: CalendarDays, t: "Minimum Duration", us: "1 month (flexible)", them: "6-12 month lock-in" },
  { Icon: Package, t: "Item Tracking", us: "Barcode per item", them: "No tracking" },
  { Icon: ShieldCheck, t: "Insurance", us: "Available (Free)", them: "Rarely offered" },
]

export function QuoteFacts() {
  return (
    <div className={`${q.root} ${s.page} ${sora.variable} ${manrope.variable}`}>
      <div className={q.facts}>
        <div className={`${q.wide} ${q.factsGrid}`}>
          {FACTS.map(({ Icon, v, l, s: sub }) => (
            <div className={q.fact} key={l}>
              <span className={q.factIcon}>
                <Icon aria-hidden="true" />
              </span>
              <div>
                <strong>{v}</strong>
                <b>{l}</b>
                <span>{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function QuoteCompare() {
  return (
    <div className={`${q.root} ${s.page} ${sora.variable} ${manrope.variable}`}>
      <section className={`${q.wide} ${q.sec}`} id="compare">
        <div className={q.whyHead}>
          <span className={s.howEyebrow}>Compare</span>
          <h2>Why SafeStorage</h2>
          <p>SafeStorage vs a traditional warehouse.</p>
        </div>
        <div className={q.cxScroll}>
          <table className={q.cx}>
            <thead>
              <tr>
                <th scope="col"><span className={q.vh}>Feature</span></th>
                <th scope="col" className={q.cxh}>SafeStorage <em>Best value</em></th>
                <th scope="col" className={q.cxh2}>Traditional warehouse</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map(({ Icon, t, us, them }) => (
                <tr key={t}>
                  <th scope="row"><span className={q.cxt}><Icon aria-hidden="true" /></span>{t}</th>
                  <td><div className={q.cxc}><span className={`${q.cxi} ${q.cxy}`}><Check aria-hidden="true" /></span><span>{us}</span></div></td>
                  <td><div className={q.cxc}><span className={`${q.cxi} ${q.cxn}`}><X aria-hidden="true" /></span><span>{them}</span></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

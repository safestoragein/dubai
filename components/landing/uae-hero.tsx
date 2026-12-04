import { CalendarDays, ShieldCheck, Truck, Zap } from "lucide-react"
import StorageQuoteForm from "@/components/landing/storage-quote-form"
import q from "@/components/landing/storage-quote.module.css"

const CHIPS = [
  { Icon: Truck, t: "Doorstep pickup" },
  { Icon: ShieldCheck, t: "CCTV secured" },
  { Icon: CalendarDays, t: "No lock-in" },
  { Icon: Zap, t: "Quote in 2 mins" },
]

/**
 * Hero for the UAE-wide service pages: headline on the left, the quote form on the right (same
 * layout as /storage-quote). The form creates the quotation and sends the visitor to /thank-you.
 * Wrapped in the storage-quote module root so the form keeps its styling.
 */
export default function UaeHero({
  kicker,
  title,
  accent,
  lede,
  defaultEmirate,
}: {
  kicker: string
  title: string
  accent: string
  lede: string
  defaultEmirate?: string
}) {
  return (
    <div className={q.root}>
      <section className={q.hero} id="top">
        <div className={`${q.wide} ${q.heroRow}`}>
          <div className={q.left}>
            <div className={q.kicker}>{kicker}</div>
            <h1>
              {title} <em>{accent}</em>
            </h1>
            <p className={q.lede}>{lede}</p>
            <a className={q.heroCta} href="#quote">
              Get a free quote <span aria-hidden="true">→</span>
            </a>
            <div className={q.chipRow}>
              {CHIPS.map(({ Icon, t }) => (
                <div className={q.chip} key={t}>
                  <Icon aria-hidden="true" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
          <StorageQuoteForm anchorId="quote" defaultEmirate={defaultEmirate} />
        </div>
      </section>
    </div>
  )
}

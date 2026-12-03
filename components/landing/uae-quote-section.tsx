import StorageQuoteForm from "@/components/landing/storage-quote-form"
import q from "@/components/landing/storage-quote.module.css"

/**
 * Quote form for the UAE-wide service pages. Same form as /storage-quote: it creates the quotation
 * and sends the visitor to /thank-you (the same hand-off the Dubai flow uses). Wrapped in the
 * storage-quote module root so the form keeps its styling outside that page.
 */
export default function UaeQuoteSection() {
  return (
    <section className={q.root} id="get-your-quote" aria-label="Get a free storage quote">
      <div className={q.wide} style={{ padding: "36px 0 8px" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(1.5rem, 3vw, 2.1rem)", fontWeight: 700, margin: "0 0 6px" }}>
          Get your free quote
        </h2>
        <p style={{ textAlign: "center", margin: "0 auto 14px", maxWidth: 560, opacity: 0.8 }}>
          Tell us where you are and what you need to store. We collect from any emirate and call you back with your quote.
        </p>
        <StorageQuoteForm anchorId="quote" />
      </div>
    </section>
  )
}

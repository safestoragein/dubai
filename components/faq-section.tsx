"use client"

import { m } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How much does storage cost in the UAE?",
    answer:
      "SafeStorage UAE offers secure storage starting from 12 AED / sqft. The final price depends on the unit size, rental duration, and any additional services. Importantly, our pricing is fully transparent — what we quote is what you pay, with no admin fees, hidden charges, or deposit surprises. We also offer a price-match guarantee: show us a lower quote and we'll beat it.",
  },
  {
    question: "Do you offer door-to-door service across the UAE?",
    answer:
      "Yes — we offer door-to-door pickup & delivery across the UAE (Dubai, Abu Dhabi, Sharjah, Ajman, Al Ain, Ras Al Khaimah and Fujairah). Our professional team will come to your home or office, bring packing materials, carefully load your items, and transport them to our secure facility. When you need anything back, we deliver it to your door. No truck rental and no heavy lifting needed on your part. Same-day pickup is available for bookings confirmed before 12 PM.",
  },
  {
    question: "What size storage unit do I need?",
    answer:
      "Unit sizes range from 25 sq ft (ideal for a studio's worth of boxes and small items) up to 200+ sq ft (suitable for a full villa's contents including appliances and furniture sets). Not sure what size fits your needs? Send our team a description or photos of your belongings and we'll recommend the right size — no guesswork needed.",
  },
  {
    question: "Is there a minimum contract or lock-in period?",
    answer:
      "No. SafeStorage offers fully flexible month-to-month plans with no minimum commitment and no lock-in period. You can store for as little as 2 weeks or as long as several years. You can also upgrade or downsize your unit anytime with just 48 hours' notice, and cancel at any time with zero penalties.",
  },
  {
    question: "What items are not allowed in storage?",
    answer:
      "Please note we do not store the following items: food or grocery items, liquids, detergents, cosmetics, ornaments or jewellery, medicines, and masala or spice items. For safety reasons we also do not allow flammable or combustible materials (petrol, gas cylinders), illegal or controlled substances, live plants or animals, firearms, explosives, or any hazardous chemicals. If you're unsure whether a specific item can be stored, simply call us on +971505773388 and we'll advise you immediately.",
  },
  {
    question: "How do I get started with SafeStorage UAE?",
    answer:
      "Getting started is easy. Fill out the free quote form on our website, call us on +971505773388, or WhatsApp us — and one of our storage consultants will guide you through the entire process. We'll confirm your unit size, schedule your door-to-door pickup, and handle everything from there. Most customers are set up within 24 hours of their first enquiry.",
  },
]

// Build the FAQPage schema from the questions this section actually renders.
// It previously imported the 30-question `faqSchema` from lib/structured-data,
// so the homepage claimed 30 Q&As while showing 6 — Google requires FAQ markup
// to match content visible on the page, and the surplus 24 appeared nowhere.
const faqPageSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://safestorage.ae/#faq",
  mainEntity: faqs.slice(0, 5).map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
}

export default function FAQSection() {
  return (
    <section className="w-full py-20 bg-white" id="faq">
      {/* Add FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
        suppressHydrationWarning
      />
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <m.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Frequently Asked Questions About Storage in the UAE
          </m.h2>
        </div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.slice(0, 5).map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-medium text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </m.div>
      </div>
    </section>
  )
}

/**
 * FAQPage markup for a blog post, read from the FAQ section the post already
 * shows. Handles the two shapes in the post bodies: <p><strong>Q</strong><br>A</p>
 * and <h3>Q</h3><p>A</p>. Returns null when there is no such section, so nothing
 * is ever marked up that a reader cannot see.
 */
const text = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&#x27;|&rsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&mdash;|&ndash;/g, "-")
    .replace(/\s+/g, " ")
    .trim()

export function blogFaqSchema(html: string) {
  const head = /<h2[^>]*>(?:(?!<\/h2>)[\s\S])*?(?:Frequently Asked|FAQ|Common Questions)[\s\S]*?<\/h2>/i.exec(html)
  if (!head) return null
  const rest = html.slice(head.index + head[0].length)
  const section = rest.split(/<h2[\s>]/i)[0]
  const pairs = [
    ...section.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>(?:\s|<(?:p|div)[^>]*>(?:\s|&nbsp;)*<\/(?:p|div)>)*<(p|div)[^>]*>([\s\S]*?)<\/\2>/gi),
    ...section.matchAll(/<p[^>]*>\s*<strong[^>]*>([^<]*\?)\s*<\/strong>\s*(?:<br\s*\/?>)?\s*([\s\S]*?)<\/p>/gi),
  ]
    .map((m) => ({ q: text(m[1]).replace(/^\d+[.)]\s*/, ""), a: text(m[m.length - 1]) }))
    .filter((f) => f.q.endsWith("?") && f.a)
  if (!pairs.length) return null
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pairs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}

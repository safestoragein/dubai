// Server components that render the parts of a SeoOverride a page does not
// already lay out itself. Both render nothing when the override is empty.
import type { SeoOverride } from "@/lib/seo-override"
import s from "@/components/landing/landing.module.css"

/** Optional intro block, rendered right under the hero/trust strip. */
export function SeoIntro({ override }: { override: SeoOverride | null }) {
  if (!override?.intro_html) return null
  return (
    <section className={`${s.section} ${s.wrap}`} style={{ paddingBottom: 0 }}>
      <div dangerouslySetInnerHTML={{ __html: override.intro_html }} />
    </section>
  )
}

/** Extra {h2, html} sections, rendered after the page's existing content. */
export function SeoExtraSections({ override }: { override: SeoOverride | null }) {
  if (!override?.extra_sections?.length) return null
  return (
    <>
      {override.extra_sections.map((sec, i) => (
        <section key={i} className={`${s.section} ${s.wrap}`} style={{ paddingTop: 0 }}>
          <h2>{sec.h2}</h2>
          {/* html is written through the token-guarded, validated back-office API */}
          <div dangerouslySetInnerHTML={{ __html: sec.html }} />
        </section>
      ))}
    </>
  )
}

import s from "@/components/landing/landing.module.css"

/** A short section carried over from blog posts that were merged into a page (Dec 2026). */
export default function MergedGuide({ id, title, intro, items }: { id: string; title: string; intro: string; items: [string, string][] }) {
  return (
    <section className={`${s.section} ${s.wrap}`} id={id} style={{ paddingTop: 0, paddingBottom: 26 }}>
      <div className={s.howHead}>
        <div>
          <h2>{title}</h2>
        </div>
        <p>{intro}</p>
      </div>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        {items.map(([h, p]) => (
          <div className={s.miniCard} key={h}>
            <div>
              <b>{h}</b>
              <small>{p}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

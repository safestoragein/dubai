"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Google Maps embed that is only inserted once it is within ~200px of the viewport.
 *
 * A plain `<iframe loading="lazy">` still starts loading well before it is visible
 * (Chrome's lazy-load distance is thousands of px on a fast connection), and the embed
 * pulls ~465 KiB of Maps JavaScript - enough to push /contact's mobile LCP past 5 s.
 * The container keeps the same size, so nothing shifts when the map appears.
 */
export default function LazyMapEmbed({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!("IntersectionObserver" in window)) {
      setShow(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: "200px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} style={{ width: "100%", height: "100%", minHeight: 280 }}>
      {show && (
        <iframe
          title={title}
          src={src}
          width="100%"
          height="100%"
          style={{ border: 0, display: "block" }}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </div>
  )
}

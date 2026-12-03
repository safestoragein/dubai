import { NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { invalidateSeoOverrides } from "@/lib/seo-override"
import { submitPageUrl } from "@/lib/seo-indexing"

// Called by safestorage.in (modules/seo_pages) right after a page is published
// or rolled back.   POST /api/revalidate-seo?secret=<REVALIDATE_SECRET>
// Body: {"paths": ["/self-storage-dubai", ...]}
//
// Order: drop the memo FIRST, otherwise the regenerated page would be rebuilt
// from the same stale rows. Only same-site absolute paths are accepted, so the
// secret cannot be used to churn arbitrary cache keys.
export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret")
  if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ status: "error", message: "Invalid secret" }, { status: 401 })
  }
  let paths: string[] = []
  try {
    const body = await request.json()
    if (Array.isArray(body?.paths)) paths = body.paths.filter((p: unknown) => typeof p === "string")
  } catch {}
  paths = paths.filter((p) => /^\/[a-z0-9\-\/]*$/.test(p)).slice(0, 20)

  invalidateSeoOverrides()
  for (const p of paths) revalidatePath(p)
  revalidatePath("/sitemap.xml")

  // Submit each page to Google's Indexing API. Awaited (a handful of URLs, one
  // round trip each) so the caller gets the real outcome back, but a failure
  // here never fails the publish: the page is already live and revalidated.
  const indexing: { url: string; ok: boolean; error: string | null }[] = []
  if (request.nextUrl.searchParams.get("index") !== "0") {
    for (const p of paths) {
      const url = `https://safestorage.ae${p === "/" ? "" : p}`
      try {
        const r = await submitPageUrl(url)
        indexing.push({ url, ok: r.ok, error: r.error })
      } catch (e) {
        indexing.push({ url, ok: false, error: String(e) })
      }
    }
  }
  return NextResponse.json({ status: "success", revalidated: paths, indexing })
}

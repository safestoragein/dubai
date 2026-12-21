import BlogPostDetail from "@/components/blog/blog-post-detail"
import SchemaScript from "@/components/schema-script"
import { blogFaqSchema } from "@/lib/blog-faq"
import type { Metadata } from "next"
import { cache } from "react"
import { notFound, permanentRedirect } from "next/navigation"
import { blogImageUrl } from "@/lib/blog-image"
import { normaliseFeedContent, isRepointedBlogSlug, uniqueMetaTitle, unlinkDeadBlogLinks, stripOwnPrice } from "@/lib/blog-meta"
import { toBlogPost } from "@/lib/blog-post"
import { getBlogFeedSafe, getBlogFeedFresh, publishedOnly } from "@/lib/blog-feed"
import { BLOG_AUTHOR } from "@/lib/company-facts"

import { isWithheldSlug } from "@/lib/blog-feed"
// ISR: regenerate at most once per hour
export const revalidate = 3600

// Helper function to generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Which post does this slug name?
 *
 * TITLE FIRST, id-prefix only as a fallback. The other way round — which is how
 * this read until 2026-09-09 — hands any post whose title STARTS WITH A NUMBER
 * to a completely different post: "10 Best Movers and Packers in Dubai 2026"
 * has the slug 10-best-movers-…, `/^(\d+)-/` claimed it for post id 10, and the
 * canonical redirect below then 308'd readers to post 10's article. Four posts
 * were unreachable at their own URLs that way, all four of them in the sitemap,
 * so Search Console saw four redirecting entries and Google indexed none of the
 * articles. Their titles are ordinary listicle titles; more will be written.
 *
 * The id form still works, because links of the shape /blog/147-anything are in
 * the feed and in the wild — it is just no longer allowed to outrank a post
 * that genuinely owns the slug.
 */
function matchPost(rows: any[], slug: string): any {
  const byTitle = rows.find((b: any) => generateSlug(b.title || b.seo_title || '') === slug)
  if (byTitle) return byTitle

  const idMatch = slug.match(/^(\d+)-/)
  if (!idMatch) return undefined
  const wantedId = parseInt(idMatch[1])
  return rows.find((b: any) => (parseInt(b.post_id) || 0) === wantedId)
}

interface BlogPostPageProps {
  params: Promise<{
    slug: string
  }>
}

// cache() deduplicates this across generateMetadata + page component in a single request
//
// The feed is ~11 MB and this runs once per statically generated post. The
// `next: { revalidate: 3600 }` this used to pass never cached anything -- Next's
// data cache rejects entries over 2 MB -- so all 281 posts each re-downloaded
// the whole feed. getBlogFeedSafe() memoises it in the process (and holds the
// last good copy), which also protects the timeout path below: the catch returns
// [] and the page component then calls notFound(), baking a permanent 404 into a
// post that exists. Observed locally: three live posts built as 404 while still
// being linked from every page of the listing.
const fetchAllBlogs = cache(async () => getBlogFeedSafe())

// Pre-generate all CMS blog post pages at build time so they're served
// as static HTML from CDN instead of being server-rendered on demand.
export async function generateStaticParams() {
  try {
    const blogs = await fetchAllBlogs()
    return blogs
      .map((post: any) => {
        const title = post.title || post.seo_title || ''
        const slug = generateSlug(title)
        // Withheld posts must not be prerendered. next.config.mjs 301s them,
        // so the page would be unreachable anyway — but building an orphan
        // that only a redirect hides is one config edit away from publishing
        // content that was deliberately withdrawn.
        // isRepointedBlogSlug covers the same hazard for posts that were
        // re-titled or superseded: next.config.mjs 301s them, so prerendering
        // one produces a page nothing can reach and the sitemap must not list.
        return slug && !isWithheldSlug(slug) && !isRepointedBlogSlug(slug) ? { slug } : null
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  let canonicalUrl = `https://safestorage.ae/blog/${slug}`

  try {
    const blogs = await fetchAllBlogs()

    const post = matchPost(blogs, slug)

    if (!post) {
      return {
        title: { absolute: "Blog Post Not Found" },
        description: "The requested blog post could not be found.",
        robots: { index: false, follow: false },
        alternates: { canonical: canonicalUrl, languages: { 'en': canonicalUrl, 'x-default': canonicalUrl } },
      }
    }

    // Canonicalise to the post's real slug, never to whatever was requested —
    // the lookup above accepts any "<post-id>-<anything>" form. See the redirect
    // in the page component below.
    canonicalUrl = `https://safestorage.ae/blog/${generateSlug(post.title || post.seo_title || '') || slug}`

    // Use seo_title for browser tab / Google title, seo_desc for meta description
    // Root layout template already appends "| SafeStorage Dubai" — do NOT add it here
    const metaTitle = uniqueMetaTitle(post, blogs)

    // Generate unique description: use seo_desc, fallback to first 160 chars of plain-text content
    const rawDesc = normaliseFeedContent(post.seo_desc)
    const description = rawDesc.trim()
      ? rawDesc.trim().slice(0, 160)
      : normaliseFeedContent(post.description)
          .replace(/<[^>]+>/g, " ")   // strip HTML tags
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 160) ||
        `Learn about ${post.title || "storage tips"} from SafeStorage Dubai experts.`

    // og:image must be a safestorage.ae URL — see the note on the page-level
    // imageUrl below. This one feeds the OpenGraph/Twitter tags.
    const imageUrl = blogImageUrl(post.post_images)

    return {
      title: { absolute: metaTitle },
      description: description,
      alternates: { canonical: canonicalUrl, languages: { 'en': canonicalUrl, 'x-default': canonicalUrl } },
      robots: {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true },
      },
      openGraph: {
        title: metaTitle,
        description: description,
        url: canonicalUrl,
        siteName: "SafeStorage Dubai",
        type: "article",
        // A post with no image of its own used to ship an EMPTY images array, so
        // the share card fell back to whatever the platform scraped. Use the site
        // OG card instead, so every blog URL shares with branding.
        images: imageUrl
          ? [{ url: imageUrl, width: 1200, height: 630, alt: metaTitle }]
          : [{ url: "/og-cover-2026.jpg", width: 1200, height: 630, alt: "SafeStorage Dubai" }],
      },
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: { absolute: "Storage Tips & Guides" },
      description: "Expert storage tips and guides from SafeStorage Dubai",
      alternates: { canonical: canonicalUrl, languages: { 'en': canonicalUrl, 'x-default': canonicalUrl } },
    }
  }
}

// One definition of "which post is this slug", used by the first lookup and by
// the fresh-feed retry below, so the two can never disagree about a match.
function findPost(blogs: any[], slug: string): any {
  // publishedOnly, so a post deactivated in the dashboard 404s instead of
  // staying reachable at its own URL after it has been "deleted".
  return matchPost(publishedOnly(blogs), slug)
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params

  let post: any = null
  try {
    post = findPost(await fetchAllBlogs(), slug)

    if (!post) {
      // Never 404 on the strength of a memoised feed.
      //
      // This route is `revalidate = 3600`, so notFound() is not a transient
      // answer -- Next stores it as a prerendered 404 and serves it for an hour.
      // Anyone who opened a post's URL in the minute before it was published
      // therefore killed that post for everyone until the window expired, while
      // the feed, /api/blogs/summaries and the sitemap all had it. That is
      // exactly what happened to post 320 on 2026-09-07.
      //
      // A miss is rare and a wrong miss is expensive, so it is worth one fresh
      // read of the source before committing to it. getBlogFeedFresh throttles
      // itself, so a bot spraying invented slugs cannot turn this into a
      // download per request.
      post = findPost(await getBlogFeedFresh(), slug)
    }

    if (!post) {
      notFound()
    }
  } catch (error) {
    console.error('Error checking blog post:', error)
    // API failed — treat as not found to avoid soft 404
    notFound()
  }

  // The lookup above resolves ANY "<post-id>-<anything>" slug to the same post,
  // so /blog/147-a and /blog/147-b both returned 200 and each declared itself
  // canonical — unlimited duplicate URLs, every one self-canonicalising. Redirect
  // to the post's real slug instead, and always canonicalise to that.
  const trueSlug = generateSlug(post.title || post.seo_title || '') || slug
  if (slug !== trueSlug) {
    permanentRedirect(`/blog/${trueSlug}`)
  }

  const canonicalUrl = `https://safestorage.ae/blog/${trueSlug}`

  // Links in this body to posts that have since been unpublished are unwrapped
  // rather than left pointing at a 404. blogSlug over publishedOnly() is the
  // same definition of "served" that /blog/[slug] itself uses, so the two cannot
  // disagree about which posts exist. See unlinkDeadBlogLinks.
  const liveSlugs = new Set(
    publishedOnly(await fetchAllBlogs()).map((b: any) =>
      generateSlug(b.title || b.seo_title || ""),
    ),
  )
  const bodyCleaned = {
    ...post,
    description: unlinkDeadBlogLinks(post?.description || "", (s) => liveSlugs.has(s)),
  }

  // Serve the article image from safestorage.ae rather than hotlinking the India
  // domain — this URL is what og:image and the BlogPosting schema publish, so a
  // .in URL here hands the image's SEO value to the wrong domain.
  const imageUrl =
    blogImageUrl(post?.post_images) ||
    'https://safestorage.ae/images/storage-facility-background.png'

  const plainText = normaliseFeedContent(post?.description)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 200)

  // One publication date for the schema, the visible byline and the hydrated
  // client state. A `new Date()` fallback would differ between the server render
  // and hydration, so an undated row simply renders no date rather than a
  // fabricated one.
  const publishedAt = post?.created_at || ''

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl}#article`,
    headline: stripOwnPrice(post?.seo_title || post?.title || ''),
    name: post?.title || '',
    description: normaliseFeedContent(post?.seo_desc).trim() || plainText,
    image: {
      '@type': 'ImageObject',
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    url: canonicalUrl,
    datePublished: publishedAt,
    dateModified: post?.updated_at || publishedAt,
    author: {
      '@type': 'Organization',
      // Must equal the byline rendered by blog-post-detail.tsx.
      name: BLOG_AUTHOR,
      url: 'https://safestorage.ae',
    },
    publisher: {
      '@id': 'https://safestorage.ae/#organization',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    keywords: post?.tags || '',
    articleSection: post?.post_category || 'Storage Tips',
    inLanguage: 'en-AE',
    isPartOf: {
      '@type': 'Blog',
      '@id': 'https://safestorage.ae/blog#blog',
      name: 'SafeStorage Dubai Blog',
      publisher: { '@id': 'https://safestorage.ae/#organization' },
    },
  }

  const faqSchema = blogFaqSchema(bodyCleaned.description)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://safestorage.ae' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://safestorage.ae/blog' },
      { '@type': 'ListItem', position: 3, name: post?.title || slug, item: canonicalUrl },
    ],
  }

  return (
    <>
      <SchemaScript schema={[blogPostingSchema, breadcrumbSchema, ...(faqSchema ? [faqSchema] : [])]} />
      {/* The post row is already in hand, so the article renders on the server.
          It used to be handed to the client as a bare slug, which meant the HTML
          served to crawlers was a spinner reading "Loading article…" with a
          visually-hidden H1 standing in for the body — on all 284 posts. */}
      <BlogPostDetail slug={trueSlug} initialPost={toBlogPost(bodyCleaned, publishedAt)} />

    </>
  )
}

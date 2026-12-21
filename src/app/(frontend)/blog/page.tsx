import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Calendar, Clock, Search } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { PageScripts } from '@/components/PageScripts'
import { ScrollReveal } from '@/components/ScrollReveal'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog — Karan Kumbhare',
  description: 'Articles, engineering notes, and guides on React, Next.js, TypeScript, and Shopify.',
}

interface BlogLandingPageProps {
  searchParams: Promise<{ category?: string; q?: string }>
}

export default async function BlogLandingPage({ searchParams }: BlogLandingPageProps) {
  const { category = 'all', q = '' } = await searchParams
  const activeCategory = category.trim() || 'all'
  const query = q.trim().toLowerCase()

  const payload = await getPayload({ config })

  const [landingRes, categoriesRes, postsRes] = await Promise.all([
    payload.findGlobal({ slug: 'blog-landing-page' }).catch(() => null),
    payload.find({ collection: 'blog-categories', limit: 50, depth: 0 }).catch(() => ({ docs: [] })),
    payload
      .find({
        collection: 'blog-posts',
        sort: '-publishedDate',
        limit: 100,
        depth: 2,
      })
      .catch(() => ({ docs: [] })),
  ])

  const landing = landingRes as unknown as Record<string, unknown> | null
  const pageTitle =
    (typeof landing?.title === 'string' && landing.title.trim()) || 'Blog.'
  const pageSubheading =
    (typeof landing?.subheading === 'string' && landing.subheading.trim()) || 'Articles'
  const pageDescription =
    (typeof landing?.description === 'string' && landing.description.trim()) ||
    'Engineering notes, case studies, and practical guides.'

  const categories = (categoriesRes.docs || []) as Array<{
    id: string | number
    name?: string | null
    slug?: string | null
  }>

  const allPosts = postsRes.docs || []
  const filteredPosts = allPosts.filter((doc) => {
    const p = doc as unknown as Record<string, unknown>
    if (activeCategory !== 'all') {
      const cats = Array.isArray(p.category)
        ? (p.category as Array<{ slug?: string }>).map((c) => c?.slug)
        : []
      if (!cats.includes(activeCategory)) return false
    }
    if (query) {
      const title = typeof p.title === 'string' ? p.title.toLowerCase() : ''
      const excerpt = typeof p.excerpt === 'string' ? p.excerpt.toLowerCase() : ''
      if (!title.includes(query) && !excerpt.includes(query)) return false
    }
    return true
  })

  return (
    <>
      <PageScripts
        headerScript={typeof landing?.headerScript === 'string' ? landing.headerScript : null}
        afterOpeningBodyScript={
          typeof landing?.afterOpeningBodyScript === 'string'
            ? landing.afterOpeningBodyScript
            : null
        }
        beforeClosingBodyScript={
          typeof landing?.beforeClosingBodyScript === 'string'
            ? landing.beforeClosingBodyScript
            : null
        }
      />
      <ScrollReveal immediate>
      <section className="blog listing">
      <div className="inner-wrap">
        <div className="container-app">
          <div className="mb-8 border-b border-border pb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {pageSubheading}
            </p>
            <Heading as="h1" className="mt-2">
              {pageTitle}
            </Heading>
            <Text variant="description" className="mt-2 max-w-2xl">
              {pageDescription}
            </Text>
          </div>

          {/* Filters & Search */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={query ? `/blog?q=${encodeURIComponent(query)}` : '/blog'}
                className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-accent text-white'
                    : 'border border-border bg-card text-ink hover:bg-background'
                }`}
              >
                All
              </Link>
              {categories.map((cat) => {
                const slug = cat.slug || ''
                if (!slug) return null
                const href = query
                  ? `/blog?category=${encodeURIComponent(slug)}&q=${encodeURIComponent(query)}`
                  : `/blog?category=${encodeURIComponent(slug)}`
                return (
                  <Link
                    key={cat.id}
                    href={href}
                    className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                      activeCategory === slug
                        ? 'bg-accent text-white'
                        : 'border border-border bg-card text-ink hover:bg-background'
                    }`}
                  >
                    {cat.name || slug}
                  </Link>
                )
              })}
            </div>

            <form action="/blog" method="GET" className="flex items-center gap-2">
              {activeCategory !== 'all' && (
                <input type="hidden" name="category" value={activeCategory} />
              )}
              <div className="relative min-w-[220px]">
                <Search
                  size={16}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint"
                />
                <input
                  type="search"
                  name="q"
                  defaultValue={q}
                  placeholder="Search articles..."
                  className="h-9 w-full rounded-lg border border-border bg-card pr-3 pl-9 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-9 rounded-lg border border-border bg-card px-3.5 text-sm font-medium text-ink transition-colors hover:border-ink/30"
              >
                Search
              </button>
            </form>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center">
              <p className="text-sm text-muted">No articles found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((doc) => {
                const p = doc as unknown as Record<string, unknown>
                const slug = typeof p.slug === 'string' ? p.slug : ''
                const title = typeof p.title === 'string' ? p.title : slug
                const excerpt = typeof p.excerpt === 'string' ? p.excerpt : ''
                const readTime = typeof p.readTime === 'string' ? p.readTime : ''
                const publishedDate =
                  typeof p.publishedDate === 'string' && p.publishedDate
                    ? new Date(p.publishedDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })
                    : ''
                const cover =
                  p.coverImage && typeof p.coverImage === 'object' && 'url' in p.coverImage
                    ? (p.coverImage as { url?: string; alt?: string })
                    : null

                return (
                  <Card key={String(p.id || slug)} hoverable className="flex flex-col overflow-hidden !p-0">
                    {cover?.url && (
                      <Link href={`/blog/${slug}`} className="block aspect-video overflow-hidden">
                        <Image
                          src={cover.url}
                          alt={cover.alt || title}
                          width={640}
                          height={360}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        {(publishedDate || readTime) && (
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                            {publishedDate && (
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                                {publishedDate}
                              </span>
                            )}
                            {readTime && (
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                {readTime}
                              </span>
                            )}
                          </div>
                        )}
                        <Heading as="h3" className="mt-2 text-[17px] leading-[24px]">
                          <Link href={`/blog/${slug}`} className="hover:text-accent">
                            {title}
                          </Link>
                        </Heading>
                        {excerpt && (
                          <Text variant="description" className="mt-2 line-clamp-2 text-sm">
                            {excerpt}
                          </Text>
                        )}
                      </div>
                      <Link
                        href={`/blog/${slug}`}
                        className="mt-4 inline-flex items-center text-xs font-semibold text-accent hover:underline"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
      </ScrollReveal>
    </>
  )
}

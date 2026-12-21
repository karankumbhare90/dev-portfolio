import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ArrowLeft, Calendar, Clock, Layers } from 'lucide-react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RenderBlocks } from '@/components/RenderBlocks'
import { PageScripts } from '@/components/PageScripts'
import { ScrollReveal } from '@/components/ScrollReveal'
import { BlogToc, type TocHeading } from '@/components/BlogToc'

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>
}

async function getBlogPost(slug: string) {
  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'blog-posts',
      where: { slug: { equals: slug } },
      depth: 2,
      limit: 1,
    })
    return res.docs[0] || null
  } catch {
    return null
  }
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function extractTextFromNode(node: Record<string, unknown>): string {
  if (typeof node.text === 'string') return node.text
  if (Array.isArray(node.children)) {
    return (node.children as Array<Record<string, unknown>>).map(extractTextFromNode).join('')
  }
  return ''
}

function extractTocHeadings(content: unknown): TocHeading[] {
  const root = (content as { root?: { children?: Array<Record<string, unknown>> } } | null)?.root
  if (!Array.isArray(root?.children)) return []
  const headings: TocHeading[] = []
  for (const child of root.children) {
    if (child?.type === 'heading' && (child.tag === 'h2' || child.tag === 'h3')) {
      const text = extractTextFromNode(child).trim()
      if (text) {
        headings.push({ id: slugifyHeading(text), text })
      }
    }
  }
  return headings
}

async function getRelatedPosts(currentSlug: string) {
  try {
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'blog-posts',
      where: { slug: { not_equals: currentSlug } },
      sort: '-publishedDate',
      limit: 2,
      depth: 0,
    })
    return res.docs || []
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return { title: 'Post Not Found' }
  const p = post as unknown as Record<string, unknown>
  const title =
    (typeof p.metaTitle === 'string' && p.metaTitle.trim()) ||
    `${typeof p.title === 'string' ? p.title : slug} — Karan Kumbhare`
  const description =
    (typeof p.metaDescription === 'string' && p.metaDescription.trim()) ||
    (typeof p.excerpt === 'string' ? p.excerpt : undefined)
  const noIndex = Boolean(p.noIndex)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  }
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params
  const [post, relatedPosts] = await Promise.all([getBlogPost(slug), getRelatedPosts(slug)])

  if (!post) {
    notFound()
  }

  const p = post as unknown as Record<string, unknown>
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

  const categories = Array.isArray(p.category)
    ? (p.category as Array<{ id?: string | number; name?: string }>)
        .map((c) => c?.name)
        .filter((n): n is string => Boolean(n))
    : []

  const techTags = Array.isArray(p.techTags)
    ? (p.techTags as Array<{ tag?: string }>)
        .map((t) => t?.tag)
        .filter((t): t is string => Boolean(t))
    : []

  const cover =
    p.coverImage && typeof p.coverImage === 'object' && 'url' in p.coverImage
      ? (p.coverImage as { url?: string; alt?: string; width?: number; height?: number })
      : null

  const blocks = Array.isArray(p.blocks) ? p.blocks : []
  const tocHeadings = extractTocHeadings(p.content)

  return (
    <>
      <PageScripts
        headerScript={typeof p.headerScript === 'string' ? p.headerScript : null}
        afterOpeningBodyScript={typeof p.afterOpeningBodyScript === 'string' ? p.afterOpeningBodyScript : null}
        beforeClosingBodyScript={typeof p.beforeClosingBodyScript === 'string' ? p.beforeClosingBodyScript : null}
      />
      <ScrollReveal immediate>
      <article className="mx-auto container-app px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Blog</span>
      </Link>

      <header className="mt-6 border-b border-border pb-6">
        {(categories.length > 0 || publishedDate || readTime) && (
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-accent/10 px-2.5 py-0.5 font-semibold uppercase tracking-wider text-accent"
              >
                {cat}
              </span>
            ))}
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

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h1>

        {excerpt && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{excerpt}</p>}

        {techTags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground/85"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className={tocHeadings.length > 0 ? 'mt-8 lg:grid lg:grid-cols-[360px_1fr] lg:gap-10' : 'mt-8'}>
        <BlogToc headings={tocHeadings} />

        <div className="min-w-0">
          {cover?.url && (
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src={cover.url}
                alt={cover.alt || title}
                width={cover.width || 1200}
                height={cover.height || 630}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
          )}

          {Boolean(p.content) && (
            <div className={`blog-rte ${cover?.url ? 'mt-8' : ''}`}>
              <RichText
                data={p.content as Parameters<typeof RichText>[0]['data']}
                converters={({ defaultConverters }) => ({
                  ...defaultConverters,
                  heading: ({ node, nodesToJSX }) => {
                    const Tag = (node.tag || 'h2') as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
                    const text = extractTextFromNode(node as unknown as Record<string, unknown>).trim()
                    const id = text ? slugifyHeading(text) : undefined
                    return (
                      <Tag id={id} className="scroll-mt-24">
                        {nodesToJSX({ nodes: node.children || [] })}
                      </Tag>
                    )
                  },
                  blocks: {
                codeBlock: ({
                  node,
                }: {
                  node: { fields?: { filename?: string; language?: string; code?: string } }
                }) => {
                  const filename = node.fields?.filename?.trim()
                  const language = node.fields?.language?.trim()
                  const code = node.fields?.code || ''
                  return (
                    <div className="not-prose my-6 overflow-hidden rounded-xl border border-border bg-card">
                      {(filename || language) && (
                        <div className="flex items-center justify-between border-b border-border bg-background/60 px-4 py-2 text-xs text-muted-foreground">
                          <span className="font-mono">{filename || ''}</span>
                          <span className="font-mono uppercase">{language || ''}</span>
                        </div>
                      )}
                      <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-foreground">
                        <code className="font-mono">{code}</code>
                      </pre>
                    </div>
                  )
                },
                calloutCard: ({
                  node,
                }: {
                  node: { fields?: { title?: string; content?: unknown } }
                }) => {
                  const cardTitle = node.fields?.title?.trim()
                  const cardContent = node.fields?.content
                  return (
                    <div className="my-6 rounded-xl border border-border bg-card p-5 shadow-sm">
                      {cardTitle && (
                        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                          <Layers className="h-4 w-4 text-accent" aria-hidden="true" />
                          <span>{cardTitle}</span>
                        </div>
                      )}
                      {Boolean(cardContent) && (
                        <div className="blog-rte">
                          <RichText
                            data={cardContent as Parameters<typeof RichText>[0]['data']}
                          />
                        </div>
                      )}
                    </div>
                  )
                },
                cardGrid: ({
                  node,
                }: {
                  node: {
                    fields?: { cards?: Array<{ id?: string; title?: string; description?: string }> }
                  }
                }) => {
                  const cards = Array.isArray(node.fields?.cards) ? node.fields.cards : []
                  if (cards.length === 0) return null
                  return (
                    <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {cards.map((card, idx) => (
                        <div
                          key={card.id || idx}
                          className="rounded-xl border border-border bg-card p-5 shadow-sm"
                        >
                          {card.title && (
                            <h4 className="!mt-0 !mb-0 text-sm font-semibold text-ink">
                              {card.title}
                            </h4>
                          )}
                          {card.description && (
                            <p className="!mt-1.5 !mb-0 text-xs leading-relaxed text-muted">
                              {card.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )
                },
              },
            })}
          />
            </div>
          )}
        </div>
      </div>

      {blocks.length > 0 && (
        <div className="mt-12">
          <RenderBlocks blocks={blocks} />
        </div>
      )}

      {relatedPosts.length > 0 && (
        <section className="mt-14 border-t border-border pt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                More Articles
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                Continue reading
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-xs font-medium text-accent hover:underline"
            >
              All articles →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedPosts.map((rel) => {
              const r = rel as unknown as Record<string, unknown>
              const rSlug = typeof r.slug === 'string' ? r.slug : ''
              const rTitle = typeof r.title === 'string' ? r.title : rSlug
              const rExcerpt = typeof r.excerpt === 'string' ? r.excerpt : ''
              const rDate =
                typeof r.publishedDate === 'string' && r.publishedDate
                  ? new Date(r.publishedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                    })
                  : ''

              return (
                <Link
                  key={String(r.id || rSlug)}
                  href={`/blog/${rSlug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-accent/40"
                >
                  <div>
                    {rDate && <p className="text-xs text-muted">{rDate}</p>}
                    <h3 className="mt-2 text-base font-bold text-ink group-hover:text-accent">
                      {rTitle}
                    </h3>
                    {rExcerpt && (
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                        {rExcerpt}
                      </p>
                    )}
                  </div>
                  <span className="mt-4 inline-flex items-center text-xs font-medium text-accent">
                    Read Article →
                  </span>
                </Link>
              )
            })}
          </div>
        </section>
      )}
    </article>
      </ScrollReveal>
    </>
  )
}

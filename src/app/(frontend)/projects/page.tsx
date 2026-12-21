import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { CheckCircle2, Clock, Code2, Search } from 'lucide-react'
import { Badge, TechTag } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { PageScripts } from '@/components/PageScripts'
import { ScrollReveal } from '@/components/ScrollReveal'
import { RenderBlocks, type PageBlock } from '@/components/RenderBlocks'
import { sanitizeText } from '@/lib/security'

export const dynamic = 'force-dynamic'

function buildProjectsHref(params: {
  category?: string
  q?: string
  sort?: string
  page?: number
}): string {
  const sp = new URLSearchParams()
  if (params.category && params.category !== 'all') sp.set('category', params.category)
  if (params.q) sp.set('q', params.q)
  if (params.sort && params.sort !== 'newest') sp.set('sort', params.sort)
  if (params.page && params.page > 1) sp.set('page', String(params.page))
  const qs = sp.toString()
  return qs ? `/projects?${qs}` : '/projects'
}

export default async function ProjectsListingRoute({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string; sort?: string; page?: string }>
}) {
  const resolved = await searchParams
  const activeCategory = sanitizeText(resolved.category ?? 'all', 80) || 'all'
  const query = sanitizeText(resolved.q ?? '', 120)
  const sortParam = resolved.sort === 'oldest' || resolved.sort === 'az' ? resolved.sort : 'newest'
  const currentPage = Math.max(1, Number.parseInt(resolved.page ?? '1', 10) || 1)

  const payload = await getPayload({ config })
  const [listingPage, categoriesRes] = await Promise.all([
    payload.findGlobal({ slug: 'project-listing-page', depth: 2 }),
    payload.find({ collection: 'project-categories', limit: 50, sort: 'name' }),
  ])

  const limit = Math.max(1, Math.min(50, Number(listingPage?.projectsPerPage) || 6))
  const enableFilter = listingPage?.enableFilter ?? true
  const enableSearchBar = listingPage?.enableSearchBar ?? true
  const isColumnLayout = listingPage?.listingLayout === 'column'

  const whereClauses: Where[] = []
  if (enableFilter && activeCategory !== 'all') {
    whereClauses.push({ 'category.slug': { equals: activeCategory } })
  }
  if (enableSearchBar && query) {
    whereClauses.push({ title: { like: query } })
  }

  const sortField =
    sortParam === 'oldest' ? 'createdAt' : sortParam === 'az' ? 'title' : '-createdAt'

  const projectsRes = await payload.find({
    collection: 'projects',
    where: whereClauses.length > 0 ? { and: whereClauses } : undefined,
    sort: sortField,
    page: currentPage,
    limit,
    depth: 2,
  })

  const subheading = listingPage?.subheading?.trim()
  const heading = listingPage?.heading?.trim() || 'All projects.'
  const description = listingPage?.description?.trim()
  const categories = categoriesRes.docs

  return (
    <>
      <PageScripts
        headerScript={listingPage?.headerScript}
        afterOpeningBodyScript={listingPage?.afterOpeningBodyScript}
        beforeClosingBodyScript={listingPage?.beforeClosingBodyScript}
      />
      <ScrollReveal immediate>
      <section className="container-app space-y-8">
        <div className='inner-wrap'>
          <header className="space-y-2">
            {subheading && <Heading as="h6">{subheading}</Heading>}
            <Heading as="h1" hero>
              {heading}
            </Heading>
            {description && (
              <Text variant="description" className="max-w-2xl">
                {description}
              </Text>
            )}
          </header>

          {(enableFilter || enableSearchBar) && (
            <div className="flex flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between">
              {enableFilter && (
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={buildProjectsHref({ category: 'all', q: query, sort: sortParam, page: 1 })}
                    className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                      activeCategory === 'all'
                        ? 'bg-accent text-white'
                        : 'border border-border bg-card text-ink hover:bg-background'
                    }`}
                  >
                    All
                  </Link>
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={buildProjectsHref({
                        category: cat.slug,
                        q: query,
                        sort: sortParam,
                        page: 1,
                      })}
                      className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                        activeCategory === cat.slug
                          ? 'bg-accent text-white'
                          : 'border border-border bg-card text-ink hover:bg-background'
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}

              {enableSearchBar && (
                <form action="/projects" method="GET" className="flex flex-wrap items-center gap-3">
                  {activeCategory !== 'all' && (
                    <input type="hidden" name="category" value={activeCategory} />
                  )}
                  <div className="relative flex-1 min-w-[220px] max-w-sm">
                    <Search
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-faint"
                    />
                    <input
                      type="search"
                      name="q"
                      defaultValue={query}
                      placeholder="Search projects..."
                      className="h-10 w-full rounded-lg border border-border bg-card pr-3 pl-9 text-[14px] text-foreground placeholder:text-faint focus:border-accent"
                    />
                  </div>
                  <select
                    name="sort"
                    defaultValue={sortParam}
                    aria-label="Sort projects"
                    className="h-10 rounded-lg border border-border bg-card px-3 text-[14px] text-ink"
                  >
                    <option value="newest">Newest</option>
                    <option value="oldest">Oldest</option>
                    <option value="az">A–Z</option>
                  </select>
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background"
                  >
                    Apply
                  </button>
                </form>
              )}
            </div>
          )}

          {projectsRes.docs.length === 0 ? (
            <Card className="py-12 text-center">
              <Heading as="h3">No projects match</Heading>
              <Text variant="description" className="mt-2">
                Try clearing your filters or search query.
              </Text>
              <Link
                href="/projects"
                className="mt-4 inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background"
              >
                Clear filters
              </Link>
            </Card>
          ) : (
            <div
              className={
                isColumnLayout
                  ? 'grid grid-cols-1 gap-6'
                  : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
              }
            >
              {projectsRes.docs.map((project) => {
                const cover =
                  (typeof project.listingImage === 'object' && project.listingImage?.url
                    ? project.listingImage
                    : null) ||
                  (typeof project.coverImage === 'object' && project.coverImage?.url
                    ? project.coverImage
                    : null)
                const cardTitle = project.listingTitle?.trim() || project.title
                const cardSummary = project.listingSummary?.trim() || null
                const statusVariant =
                  project.status === 'Live'
                    ? 'live'
                    : project.status === 'Code Only'
                      ? 'codeOnly'
                      : 'inProgress'

                return (
                  <Card key={project.id} hoverable className="flex flex-col overflow-hidden !p-0">
                    {cover?.url && (
                      <Link href={`/projects/${project.slug}`} className="block aspect-video overflow-hidden">
                        <Image
                          src={cover.url}
                          alt={cover.alt || project.title}
                          width={640}
                          height={360}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    )}
                    <div className="flex flex-1 flex-col p-4 md:p-6">
                      <Heading as="h3" className="text-[16px] leading-[24px]">
                        <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                          {cardTitle}
                        </Link>
                      </Heading>
                      {cardSummary && (
                        <Text variant="description" className="mt-2 line-clamp-2">
                          {cardSummary}
                        </Text>
                      )}
                      {(project.techTags ?? []).length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {(project.techTags ?? []).slice(0, 4).map((t, idx) => (
                            <TechTag key={`${t.tag}-${idx}`}>{t.tag}</TechTag>
                          ))}
                        </div>
                      )}
                      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                        <Badge variant={statusVariant}>
                          {project.status === 'Live' ? (
                            <CheckCircle2 size={13} strokeWidth={1.8} aria-hidden="true" />
                          ) : project.status === 'Code Only' ? (
                            <Code2 size={13} strokeWidth={1.8} aria-hidden="true" />
                          ) : (
                            <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                          )}
                          {project.status}
                        </Badge>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-[14px] font-medium text-accent hover:underline"
                        >
                          View Projects →
                        </Link>
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}

          {projectsRes.totalPages > 1 && (
            <nav
              aria-label="Projects pagination"
              className="flex items-center justify-center gap-2 pt-4"
            >
              {projectsRes.hasPrevPage && (
                <Link
                  href={buildProjectsHref({
                    category: activeCategory,
                    q: query,
                    sort: sortParam,
                    page: currentPage - 1,
                  })}
                  className="inline-flex h-10 items-center rounded-lg border border-border bg-card px-4 text-[14px] font-medium text-ink hover:bg-background"
                >
                  Previous
                </Link>
              )}
              <span className="px-3 text-[14px] text-muted">
                Page {projectsRes.page} of {projectsRes.totalPages}
              </span>
              {projectsRes.hasNextPage && (
                <Link
                  href={buildProjectsHref({
                    category: activeCategory,
                    q: query,
                    sort: sortParam,
                    page: currentPage + 1,
                  })}
                  className="inline-flex h-10 items-center rounded-lg border border-border bg-card px-4 text-[14px] font-medium text-ink hover:bg-background"
                >
                  Next
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
      </ScrollReveal>

      <RenderBlocks blocks={(listingPage?.blocks ?? []) as PageBlock[]} />
    </>
  )
}

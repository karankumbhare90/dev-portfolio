import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ArrowUpRight, FileText, FolderKanban, Globe, BookOpen } from 'lucide-react'
import {
  getHomePageCached,
  getProjectsCached,
  getResumeCached,
} from '@/lib/siteData'

export const metadata: Metadata = {
  title: 'Sitemap — Karan Kumbhare',
  description: 'Complete HTML sitemap of all pages, projects, and blog posts.',
}

interface SitemapEntry {
  title: string
  href: string
  description?: string
}

export default async function SitemapPage() {
  const payload = await getPayload({ config })

  const [homePage, resume, projects, projectListingRes, blogLandingRes, pagesRes, blogPostsRes] =
    await Promise.all([
      getHomePageCached(),
      getResumeCached(),
      getProjectsCached(),
      payload.findGlobal({ slug: 'project-listing-page' }).catch(() => null),
      payload.findGlobal({ slug: 'blog-landing-page' }).catch(() => null),
      payload.find({ collection: 'pages', limit: 100, depth: 0 }).catch(() => ({ docs: [] })),
      payload.find({ collection: 'blog-posts', limit: 100, depth: 0 }).catch(() => ({ docs: [] })),
    ])

  const mainPages: SitemapEntry[] = []

  const homeObj = homePage as unknown as Record<string, unknown> | null
  if (!homeObj?.hideFromSitemap) {
    mainPages.push({
      title: (typeof homeObj?.title === 'string' && homeObj.title.trim()) || 'Home',
      href: '/',
      description: 'Portfolio overview, skills, featured projects, experience, and contact.',
    })
  }

  const projListingObj = projectListingRes as unknown as Record<string, unknown> | null
  if (!projListingObj?.hideFromSitemap) {
    mainPages.push({
      title: (typeof projListingObj?.title === 'string' && projListingObj.title.trim()) || 'Projects',
      href: '/projects',
      description: 'All shipped and in-progress projects with filters and search.',
    })
  }

  const blogLandingObj = blogLandingRes as unknown as Record<string, unknown> | null
  if (!blogLandingObj?.hideFromSitemap) {
    mainPages.push({
      title: (typeof blogLandingObj?.title === 'string' && blogLandingObj.title.trim()) || 'Blog',
      href: '/blog',
      description: 'Articles and engineering notes.',
    })
  }

  const resumeObj = resume as unknown as Record<string, unknown> | null
  if (!resumeObj?.hideFromSitemap) {
    mainPages.push({
      title: 'Resume',
      href: '/resume',
      description: 'A4 print-ready resume.',
    })
  }

  for (const doc of pagesRes.docs || []) {
    const p = doc as unknown as Record<string, unknown>
    if (p.hideFromSitemap) continue
    const slug = typeof p.slug === 'string' ? p.slug.replace(/^\/+/, '') : ''
    if (!slug) continue
    mainPages.push({
      title: (typeof p.title === 'string' && p.title.trim()) || slug,
      href: `/${slug}`,
    })
  }

  const projectEntries: SitemapEntry[] = (Array.isArray(projects) ? projects : [])
    .filter((proj) => !(proj as unknown as Record<string, unknown>).hideFromSitemap)
    .map((proj) => {
      const p = proj as unknown as Record<string, unknown>
      const slug = typeof p.slug === 'string' ? p.slug : ''
      return {
        title: (typeof p.title === 'string' && p.title.trim()) || slug,
        href: slug ? `/projects/${slug}` : '/projects',
        description:
          typeof p.listingSummary === 'string' && p.listingSummary.trim()
            ? p.listingSummary.trim()
            : undefined,
      }
    })
    .filter((e) => Boolean(e.title))

  const blogEntries: SitemapEntry[] = (blogPostsRes.docs || [])
    .filter((post) => !(post as unknown as Record<string, unknown>).hideFromSitemap)
    .map((post) => {
      const b = post as unknown as Record<string, unknown>
      const slug = typeof b.slug === 'string' ? b.slug : ''
      return {
        title: (typeof b.title === 'string' && b.title.trim()) || slug,
        href: slug ? `/blog/${slug}` : '/blog',
      }
    })
    .filter((e) => Boolean(e.title))

  const sections = [
    {
      label: 'Main Pages',
      icon: Globe,
      entries: mainPages,
    },
    {
      label: 'Projects',
      icon: FolderKanban,
      entries: projectEntries,
    },
    {
      label: 'Blog Posts',
      icon: BookOpen,
      entries: blogEntries,
    },
  ].filter((s) => s.entries.length > 0)

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">Navigation</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Sitemap.
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          A complete index of all public pages, project case studies, and articles on this site.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <div
              key={section.label}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2 border-b border-border pb-3">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">{section.label}</h2>
                <span className="ml-auto rounded-full bg-background px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {section.entries.length}
                </span>
              </div>

              <ul className="space-y-3">
                {section.entries.map((entry) => (
                  <li key={`${section.label}-${entry.href}`}>
                    <Link
                      href={entry.href}
                      className="group flex items-start justify-between gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                    >
                      <span>{entry.title}</span>
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </Link>
                    {entry.description && (
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                        {entry.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          XML Sitemap:{' '}
          <Link href="/sitemap.xml" className="text-accent hover:underline">
            /sitemap.xml
          </Link>
        </span>
      </div>
    </section>
  )
}

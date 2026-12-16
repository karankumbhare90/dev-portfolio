import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getHomePageCached, getProjectsCached, getResumeCached } from '@/lib/siteData'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
  const entries: MetadataRoute.Sitemap = []

  try {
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

    const homeObj = homePage as unknown as Record<string, unknown> | null
    if (!homeObj?.hideFromXmlSitemap) {
      entries.push({
        url: `${baseUrl}/`,
        changeFrequency: 'weekly',
        priority: 1,
      })
    }

    const projListingObj = projectListingRes as unknown as Record<string, unknown> | null
    if (!projListingObj?.hideFromXmlSitemap) {
      entries.push({
        url: `${baseUrl}/projects`,
        changeFrequency: 'weekly',
        priority: 0.9,
      })
    }

    const blogLandingObj = blogLandingRes as unknown as Record<string, unknown> | null
    if (!blogLandingObj?.hideFromXmlSitemap) {
      entries.push({
        url: `${baseUrl}/blog`,
        changeFrequency: 'weekly',
        priority: 0.8,
      })
    }

    const resumeObj = resume as unknown as Record<string, unknown> | null
    if (!resumeObj?.hideFromXmlSitemap) {
      entries.push({
        url: `${baseUrl}/resume`,
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    }

    for (const doc of pagesRes.docs || []) {
      const p = doc as unknown as Record<string, unknown>
      if (p.hideFromXmlSitemap) continue
      const slug = typeof p.slug === 'string' ? p.slug.replace(/^\/+/, '') : ''
      if (!slug) continue
      entries.push({
        url: `${baseUrl}/${slug}`,
        lastModified: typeof p.updatedAt === 'string' ? new Date(p.updatedAt) : undefined,
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }

    for (const proj of Array.isArray(projects) ? projects : []) {
      const p = proj as unknown as Record<string, unknown>
      if (p.hideFromXmlSitemap) continue
      const slug = typeof p.slug === 'string' ? p.slug : ''
      if (!slug) continue
      entries.push({
        url: `${baseUrl}/projects/${slug}`,
        lastModified: typeof p.updatedAt === 'string' ? new Date(p.updatedAt) : undefined,
        changeFrequency: 'monthly',
        priority: 0.8,
      })
    }

    for (const post of blogPostsRes.docs || []) {
      const b = post as unknown as Record<string, unknown>
      if (b.hideFromXmlSitemap) continue
      const slug = typeof b.slug === 'string' ? b.slug : ''
      if (!slug) continue
      entries.push({
        url: `${baseUrl}/blog/${slug}`,
        lastModified: typeof b.updatedAt === 'string' ? new Date(b.updatedAt) : undefined,
        changeFrequency: 'monthly',
        priority: 0.7,
      })
    }
  } catch {
    // Fallback to root URL if DB is unavailable during build
    if (entries.length === 0) {
      entries.push({ url: `${baseUrl}/`, priority: 1 })
    }
  }

  return entries
}

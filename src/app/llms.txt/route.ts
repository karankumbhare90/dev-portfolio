import { getPayload } from 'payload'
import config from '@payload-config'
import { getGlobalSettingsCached, getProjectsCached, getBlogPostsCached } from '@/lib/siteData'

export const dynamic = 'force-dynamic'

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

  try {
    const payload = await getPayload({ config })
    const [settings, projects, blogPosts, pagesRes] = await Promise.all([
      getGlobalSettingsCached(),
      getProjectsCached(),
      getBlogPostsCached(),
      payload.find({ collection: 'pages', limit: 50, depth: 0 }).catch(() => ({ docs: [] })),
    ])

    const gs = settings as unknown as Record<string, unknown> | null
    const siteName = (typeof gs?.siteName === 'string' && gs.siteName.trim()) || 'Karan Kumbhare'

    const lines: string[] = [
      `# ${siteName}`,
      '',
      '> Frontend / React / Next.js Developer portfolio, projects, and engineering articles.',
      '',
      '## Main Pages',
      `- [Home](${baseUrl}/): Portfolio overview, skills, experience, and contact.`,
      `- [Projects](${baseUrl}/projects): Shipped and in-progress projects.`,
      `- [Blog](${baseUrl}/blog): Engineering notes and guides.`,
      `- [Resume](${baseUrl}/resume): A4 print-ready resume.`,
      `- [Sitemap](${baseUrl}/sitemap): Full HTML sitemap.`,
    ]

    for (const doc of pagesRes.docs || []) {
      const p = doc as unknown as Record<string, unknown>
      if (p.hideFromSitemap) continue
      const slug = typeof p.slug === 'string' ? p.slug.replace(/^\/+/, '') : ''
      if (!slug) continue
      const title = (typeof p.title === 'string' && p.title.trim()) || slug
      lines.push(`- [${title}](${baseUrl}/${slug})`)
    }

    if (Array.isArray(projects) && projects.length > 0) {
      lines.push('', '## Projects')
      for (const proj of projects) {
        const p = proj as unknown as Record<string, unknown>
        if (p.hideFromSitemap) continue
        const slug = typeof p.slug === 'string' ? p.slug : ''
        const title = (typeof p.title === 'string' && p.title.trim()) || slug
        const summary = typeof p.listingSummary === 'string' ? p.listingSummary.trim() : ''
        if (slug) {
          lines.push(`- [${title}](${baseUrl}/projects/${slug})${summary ? `: ${summary}` : ''}`)
        }
      }
    }

    if (Array.isArray(blogPosts) && blogPosts.length > 0) {
      lines.push('', '## Blog Posts')
      for (const post of blogPosts) {
        const b = post as unknown as Record<string, unknown>
        if (b.hideFromSitemap) continue
        const slug = typeof b.slug === 'string' ? b.slug : ''
        const title = (typeof b.title === 'string' && b.title.trim()) || slug
        const excerpt = typeof b.excerpt === 'string' ? b.excerpt.trim() : ''
        if (slug) {
          lines.push(`- [${title}](${baseUrl}/blog/${slug})${excerpt ? `: ${excerpt}` : ''}`)
        }
      }
    }

    return new Response(lines.join('\n'), {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=300',
      },
    })
  } catch {
    return new Response(`# Karan Kumbhare\n\n- [Home](${baseUrl}/)\n`, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    })
  }
}

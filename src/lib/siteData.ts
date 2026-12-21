import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import { isSafeUrl } from '@/lib/security'

export const getGlobalSettingsCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      return await payload.findGlobal({ slug: 'global-settings', depth: 2 })
    } catch {
      return null
    }
  },
  ['global-settings'],
  { revalidate: 60, tags: ['global-settings'] },
)

export const getNavigationCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      return await payload.findGlobal({ slug: 'navigation', depth: 2 })
    } catch {
      return null
    }
  },
  ['navigation'],
  { revalidate: 60, tags: ['navigation'] },
)

export const getFooterCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      return await payload.findGlobal({ slug: 'footer', depth: 2 })
    } catch {
      return null
    }
  },
  ['footer'],
  { revalidate: 60, tags: ['footer'] },
)

export const getHomePageCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      return await payload.findGlobal({ slug: 'home-page', depth: 2 })
    } catch {
      return null
    }
  },
  ['home-page'],
  { revalidate: 60, tags: ['home-page'] },
)

export const getResumeCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      return await payload.findGlobal({ slug: 'resume' as never, depth: 2 })
    } catch {
      return null
    }
  },
  ['resume'],
  { revalidate: 60, tags: ['resume'] },
)

export const getBlogPostsCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'blog-posts',
        sort: 'sortOrder',
        limit: 12,
        depth: 1,
      })
      return res.docs || []
    } catch {
      return []
    }
  },
  ['blog-posts'],
  { revalidate: 60, tags: ['blog-posts'] },
)

export const getProjectsCached = unstable_cache(
  async () => {
    try {
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'projects',
        limit: 20,
        depth: 2,
        sort: 'sortOrder',
      })
      return res.docs
    } catch {
      return []
    }
  },
  ['projects-list'],
  { revalidate: 60, tags: ['projects-list'] },
)

export interface PickerLinkItem {
  label?: string | null
  icon?: string | null
  linkType?: 'internal' | 'global' | 'external' | null
  globalPage?: string | null
  internalLink?: {
    relationTo?: string
    value?: { slug?: string | null; url?: string | null } | number | string | null
  } | null
  link?: string | null
  linkTitle?: string | null
  openInNewTab?: boolean | null
}

/**
 * Resolves a multiUrlPicker item to a safe href string, returning '#' if missing or unsafe.
 */
export function resolvePickerUrl(item: PickerLinkItem | null | undefined): string {
  if (!item) return '#'

  if (item.linkType === 'global') {
    const raw = item.globalPage?.trim() || '/'
    return isSafeUrl(raw) ? raw : '/'
  }

  if (item.linkType === 'external') {
    const raw = item.link?.trim() || ''
    return isSafeUrl(raw) ? raw : '#'
  }

  const rel = item.internalLink
  if (rel && typeof rel.value === 'object' && rel.value !== null) {
    if (rel.relationTo === 'media' && rel.value.url) {
      return isSafeUrl(rel.value.url) ? rel.value.url : '#'
    }
    const slug = rel.value.slug?.trim()
    if (slug) {
      if (rel.relationTo === 'blog-posts') return `/blog/${slug}`
      if (rel.relationTo === 'projects') return `/projects/${slug}`
      return slug === 'home' ? '/' : `/${slug}`
    }
  }

  const fallback = item.link?.trim() || ''
  return isSafeUrl(fallback) ? fallback : '#'
}

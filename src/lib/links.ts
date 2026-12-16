import { isSafeUrl } from '@/lib/security'

export interface PickerLinkItem {
  label?: string | null
  icon?: string | null
  linkType?: 'internal' | 'external' | 'global' | null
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
    const raw = item.globalPage?.trim() || ''
    return isSafeUrl(raw) ? raw : '#'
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

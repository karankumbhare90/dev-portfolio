import React from 'react'
import { RenderBlocks, type PageBlock } from '@/components/RenderBlocks'
import {
  getGlobalSettingsCached,
  getHomePageCached,
  getNavigationCached,
  getProjectsCached,
  resolvePickerUrl,
  type PickerLinkItem,
} from '@/lib/siteData'

export default async function HomePage() {
  const [homePage, settings, navigation, rawProjects] = await Promise.all([
    getHomePageCached(),
    getGlobalSettingsCached(),
    getNavigationCached(),
    getProjectsCached(),
  ])

  const projects = rawProjects.map((p) => {
    const cover =
      (typeof p.listingImage === 'object' && p.listingImage?.url ? p.listingImage : null) ||
      (typeof p.coverImage === 'object' && p.coverImage?.url ? p.coverImage : null)
    return {
      id: p.id,
      title: p.listingTitle?.trim() || p.title,
      description: p.listingSummary?.trim() || null,
      slug: p.slug,
      status: p.status,
      categoryName: typeof p.category === 'object' && p.category !== null ? p.category.name : null,
      coverUrl: cover?.url ?? null,
      coverAlt: cover?.alt ?? (p.listingTitle?.trim() || p.title),
      techTags: (p.techTags ?? []).map((t) => t.tag).filter(Boolean),
    }
  })

  const blocks = (homePage?.blocks ?? []) as PageBlock[]
  const socialLinks = (navigation?.socialLinks ?? [])
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.label))
    .map((item) => ({
      label: item.label ?? '',
      href: resolvePickerUrl(item as PickerLinkItem),
      openInNewTab: item.openInNewTab ?? true,
    }))

  return (
    <RenderBlocks
      blocks={blocks}
      contactInfo={{
        email: settings?.emailAddress,
        phone: settings?.mobileNumber || settings?.phoneNumber,
        location: settings?.shortLocation,
        mapIframeUrl: settings?.mapIframeUrl,
      }}
      socialLinks={socialLinks}
      projects={projects}
    />
  )
}

import React from 'react'
import { RenderBlocks, type PageBlock } from '@/components/RenderBlocks'
import { PageScripts } from '@/components/PageScripts'
import {
  getGlobalSettingsCached,
  getHomePageCached,
  getNavigationCached,
  getProjectsCached,
  getBlogPostsCached,
  resolvePickerUrl,
  type PickerLinkItem,
} from '@/lib/siteData'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [homePage, settings, navigation, rawProjects, rawBlogPosts] = await Promise.all([
    getHomePageCached(),
    getGlobalSettingsCached(),
    getNavigationCached(),
    getProjectsCached(),
    getBlogPostsCached(),
  ])

  const blogPosts = rawBlogPosts.map((b) => {
    const post = b as unknown as Record<string, unknown>
    const listingImg =
      post.listingImage && typeof post.listingImage === 'object' && 'url' in post.listingImage
        ? (post.listingImage as { url?: string; alt?: string })
        : null
    const coverImg =
      post.coverImage && typeof post.coverImage === 'object' && 'url' in post.coverImage
        ? (post.coverImage as { url?: string; alt?: string })
        : null
    const img = listingImg || coverImg
    return {
      id: post.id as string | number,
      title: typeof post.title === 'string' ? post.title : '',
      slug: typeof post.slug === 'string' ? post.slug : '',
      excerpt: typeof post.excerpt === 'string' ? post.excerpt : null,
      publishedDate: typeof post.publishedDate === 'string' ? post.publishedDate : null,
      readTime: typeof post.readTime === 'string' ? post.readTime : null,
      coverUrl: img?.url ?? null,
      coverAlt: img?.alt ?? (typeof post.title === 'string' ? post.title : ''),
    }
  })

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
    <>
      <PageScripts
        headerScript={homePage?.headerScript}
        afterOpeningBodyScript={homePage?.afterOpeningBodyScript}
        beforeClosingBodyScript={homePage?.beforeClosingBodyScript}
      />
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
        blogPosts={blogPosts}
      />
    </>
  )
}

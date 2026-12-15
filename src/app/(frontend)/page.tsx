import React from 'react'
import { RenderBlocks, type PageBlock } from '@/components/RenderBlocks'
import {
  getGlobalSettingsCached,
  getHomePageCached,
  getNavigationCached,
  resolvePickerUrl,
  type PickerLinkItem,
} from '@/lib/siteData'

export default async function HomePage() {
  const [homePage, settings, navigation] = await Promise.all([
    getHomePageCached(),
    getGlobalSettingsCached(),
    getNavigationCached(),
  ])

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
    />
  )
}

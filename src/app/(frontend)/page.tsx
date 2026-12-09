import React from 'react'
import { RenderBlocks, type PageBlock } from '@/components/RenderBlocks'
import { getHomePageCached } from '@/lib/siteData'

export default async function HomePage() {
  const homePage = await getHomePageCached()
  const blocks = (homePage?.blocks ?? []) as PageBlock[]

  return <RenderBlocks blocks={blocks} />
}

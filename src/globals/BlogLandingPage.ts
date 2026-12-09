import type { GlobalConfig } from 'payload'
import {
  bannerTab,
  listingContentTab,
  navigationTab,
  scriptTab,
  seoTab,
} from '@/fields/pageTabs'
import { HeroBanner } from '@/blocks/HeroBanner'
import { StatsCounters } from '@/blocks/StatsCounters'
import { TextWithImage } from '@/blocks/TextWithImage'
import { ServicesGrid } from '@/blocks/ServicesGrid'

export const BlogLandingPage: GlobalConfig = {
  slug: 'blog-landing-page',
  label: 'Blog Landing Page',
  admin: {
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        listingContentTab(),
        bannerTab(),
        {
          label: 'Widget',
          fields: [
            {
              name: 'blocks',
              label: 'Block list',
              type: 'blocks',
              blocks: [HeroBanner, StatsCounters, TextWithImage, ServicesGrid],
            },
          ],
        },
        navigationTab(),
        scriptTab(),
        seoTab(),
      ],
    },
  ],
}

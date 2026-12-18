import type { GlobalConfig } from 'payload'
import {
  listingContentTab,
  navigationTab,
  scriptTab,
  seoTab,
} from '@/fields/pageTabs'
import { HeroBanner } from '@/blocks/HeroBanner'
import { StatsCounters } from '@/blocks/StatsCounters'
import { TextWithImage } from '@/blocks/TextWithImage'
import { ServicesGrid } from '@/blocks/ServicesGrid'
import { ToolsTechnology } from '@/blocks/ToolsTechnology'
import { Timeline } from '@/blocks/Timeline'
import { HowItWorks } from '@/blocks/HowItWorks'
import { OpenSource } from '@/blocks/OpenSource'
import { FaqAccordion } from '@/blocks/FaqAccordion'
import { CtaBanner } from '@/blocks/CtaBanner'
import { ContactUs } from '@/blocks/ContactUs'
import { ProjectListing } from '@/blocks/ProjectListing'
import { BlogListing } from '@/blocks/BlogListing'
import { Text } from '@/blocks/Text'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: {
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      async () => {
        try {
          const { revalidateTag } = await import('next/cache')
          revalidateTag('home-page')
        } catch {
          // Ignore outside Next.js request/cache context (e.g. unit tests / CLI)
        }
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        listingContentTab(),
        {
          label: 'Widget',
          fields: [
            {
              name: 'blocks',
              label: 'Block list',
              type: 'blocks',
              blocks: [HeroBanner, StatsCounters, TextWithImage, ServicesGrid, ToolsTechnology, Timeline, HowItWorks, OpenSource, FaqAccordion, CtaBanner, ContactUs, ProjectListing, BlogListing, Text],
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

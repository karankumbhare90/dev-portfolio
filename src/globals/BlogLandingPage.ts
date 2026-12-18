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
import { ToolsTechnology } from '@/blocks/ToolsTechnology'
import { Timeline } from '@/blocks/Timeline'
import { HowItWorks } from '@/blocks/HowItWorks'
import { OpenSource } from '@/blocks/OpenSource'
import { FaqAccordion } from '@/blocks/FaqAccordion'
import { CtaBanner } from '@/blocks/CtaBanner'
import { ContactUs } from '@/blocks/ContactUs'
import { ProjectListing } from '@/blocks/ProjectListing'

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
      name: 'slug',
      label: 'Slug',
      type: 'text',
      defaultValue: '/blog',
    },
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
              blocks: [HeroBanner, StatsCounters, TextWithImage, ServicesGrid, ToolsTechnology, Timeline, HowItWorks, OpenSource, FaqAccordion, CtaBanner, ContactUs, ProjectListing],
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

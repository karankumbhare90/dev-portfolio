import type { CollectionConfig } from 'payload'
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
import { BlogListing } from '@/blocks/BlogListing'
import { Text } from '@/blocks/Text'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: {
    singular: 'Page',
    plural: 'Pages',
  },
  admin: {
    useAsTitle: 'title',
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'sortOrder',
      label: 'Sort Order',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'parent',
      label: 'Parent Page',
      type: 'relationship',
      relationTo: 'pages',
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

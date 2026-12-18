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

export const ProjectListingPage: GlobalConfig = {
  slug: 'project-listing-page',
  label: 'Project Listing Page',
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
      defaultValue: '/projects',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Project Listing Settings',
          fields: [
            {
              name: 'subheading',
              label: 'Subheading',
              type: 'text',
              defaultValue: 'PROJECTS',
            },
            {
              name: 'heading',
              label: 'Heading',
              type: 'text',
              defaultValue: 'All projects.',
            },
            {
              name: 'description',
              label: 'Description',
              type: 'textarea',
            },
            {
              name: 'enableFilter',
              label: 'Enable Filter',
              type: 'checkbox',
              defaultValue: true,
            },
            {
              name: 'enableSearchBar',
              label: 'Enable Search Bar',
              type: 'checkbox',
              defaultValue: true,
            },
            {
              name: 'listingLayout',
              dbName: 'list_layout',
              label: 'Listing Layout',
              type: 'select',
              defaultValue: 'grid',
              options: [
                { label: 'Grid', value: 'grid' },
                { label: 'Column', value: 'column' },
              ],
            },
            {
              name: 'projectsPerPage',
              label: 'Projects Per Page',
              type: 'number',
              defaultValue: 6,
              min: 1,
              max: 50,
            },
          ],
        },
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

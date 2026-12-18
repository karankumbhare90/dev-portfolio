import type { Block, CollectionConfig } from 'payload'
import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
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

const RteCodeBlock: Block = {
  slug: 'codeBlock',
  labels: {
    singular: 'Code Block',
    plural: 'Code Blocks',
  },
  fields: [
    {
      name: 'filename',
      label: 'Filename',
      type: 'text',
      admin: {
        placeholder: 'e.g. templates/product.json',
      },
    },
    {
      name: 'language',
      label: 'Language',
      type: 'text',
      defaultValue: 'JSON',
    },
    {
      name: 'code',
      label: 'Code',
      type: 'code',
      required: true,
    },
  ],
}

const RteCalloutBlock: Block = {
  slug: 'calloutCard',
  labels: {
    singular: 'Callout Card',
    plural: 'Callout Cards',
  },
  fields: [
    {
      name: 'title',
      label: 'Title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      label: 'Content',
      type: 'richText',
      required: true,
    },
  ],
}

const RteCardGridBlock: Block = {
  slug: 'cardGrid',
  labels: {
    singular: 'Card Grid',
    plural: 'Card Grids',
  },
  fields: [
    {
      name: 'cards',
      label: 'Cards',
      type: 'array',
      dbName: 'blog_rte_cards',
      fields: [
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}

export const BlogPosts: CollectionConfig = {
  slug: 'blog-posts',
  labels: {
    singular: 'Blog Detail Page',
    plural: 'Blog Detail Pages',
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
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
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
              name: 'category',
              label: 'Category',
              type: 'relationship',
              relationTo: 'blog-categories',
              hasMany: true,
            },
            {
              name: 'techTags',
              label: 'Technologies',
              type: 'array',
              dbName: 'blog_tech_tags',
              fields: [
                {
                  name: 'tag',
                  label: 'Technology',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'readTime',
              label: 'Read Time',
              type: 'text',
              admin: {
                placeholder: 'e.g. 5 min read',
              },
            },
            {
              name: 'publishedDate',
              label: 'Published Date',
              type: 'date',
            },
            {
              name: 'excerpt',
              label: 'Excerpt',
              type: 'textarea',
            },
            {
              name: 'coverImage',
              label: 'Cover Image',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'content',
              label: 'Content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ defaultFeatures }) => [
                  ...defaultFeatures,
                  BlocksFeature({ blocks: [RteCodeBlock, RteCalloutBlock, RteCardGridBlock] }),
                ],
              }),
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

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

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: {
    singular: 'Project Detail Page',
    plural: 'Project Detail Pages',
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
        {
          label: 'Project Detail',
          fields: [
            {
              name: 'description',
              label: 'Description',
              type: 'richText',
            },
            {
              name: 'content',
              label: 'Content',
              type: 'richText',
            },
            {
              name: 'status',
              label: 'Status',
              type: 'select',
              required: true,
              defaultValue: 'In Progress',
              options: [
                { label: 'Live', value: 'Live' },
                { label: 'Code Only', value: 'Code Only' },
                { label: 'In Progress', value: 'In Progress' },
              ],
            },
            {
              name: 'category',
              label: 'Category',
              type: 'relationship',
              relationTo: 'project-categories',
            },
            {
              name: 'techTags',
              label: 'Tech Tags',
              type: 'array',
              fields: [
                {
                  name: 'tag',
                  type: 'text',
                  required: true,
                },
              ],
            },
            {
              name: 'liveUrl',
              label: 'Live URL',
              type: 'text',
            },
            {
              name: 'githubUrl',
              label: 'GitHub URL',
              type: 'text',
            },
            {
              name: 'featured',
              label: 'Featured',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'year',
              label: 'Year',
              type: 'text',
            },
            {
              name: 'role',
              label: 'Role',
              type: 'text',
            },
            {
              name: 'coverImage',
              label: 'Cover Image',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'galleryImages',
              label: 'Gallery Images (Slider when > 1)',
              type: 'array',
              fields: [
                {
                  name: 'image',
                  label: 'Image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
            {
              name: 'caseStudy',
              label: 'Case Study',
              type: 'group',
              fields: [
                { name: 'problem', label: 'Problem', type: 'textarea' },
                { name: 'whatBuilt', label: 'What I Built', type: 'textarea' },
                { name: 'techStack', label: 'Tech Stack', type: 'textarea' },
                { name: 'whatLearned', label: 'What I Learned', type: 'textarea' },
              ],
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
              blocks: [
                HeroBanner,
                StatsCounters,
                TextWithImage,
                ServicesGrid,
                ToolsTechnology,
                Timeline,
                HowItWorks,
                OpenSource,
                FaqAccordion,
                CtaBanner,
                ContactUs,
              ],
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

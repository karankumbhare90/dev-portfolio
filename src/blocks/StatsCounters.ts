import type { Block } from 'payload'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const StatsCounters: Block = {
  slug: 'statsCounters',
  labels: {
    singular: 'Stats Counters',
    plural: 'Stats Counters',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'heading',
              label: 'Heading',
              type: 'text',
            },
    {
      name: 'headingSize',
      label: 'Heading Size',
      type: 'select',
      defaultValue: 'h2',
      options: [
        { label: 'H1', value: 'h1' },
        { label: 'H2', value: 'h2' },
        { label: 'H3', value: 'h3' },
        { label: 'H4', value: 'h4' },
        { label: 'H5', value: 'h5' },
        { label: 'H6', value: 'h6' },
      ],
    },
    {
      name: 'subheading',
      label: 'Subheading',
      type: 'text',
    },
    {
      name: 'description',
      label: 'Description',
      type: 'text',
    },
    {
      name: 'content',
      label: 'Content',
      type: 'richText',
    },
    {
      name: 'cards',
      label: 'Cards',
      type: 'array',
      fields: [
        {
          name: 'cardHeading',
          label: 'Card Heading',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Description',
          type: 'text',
        },
        {
          name: 'content',
          label: 'Content',
          type: 'text',
        },
      ],
    },
            _introLinks(),
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

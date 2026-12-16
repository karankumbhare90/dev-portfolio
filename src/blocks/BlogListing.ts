import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const BlogListing: Block = {
  slug: 'blogListing',
  labels: {
    singular: 'Blog Listing',
    plural: 'Blog Listings',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            ..._introText(),
            {
              name: 'limit',
              label: 'No of Articles to Display',
              type: 'number',
              defaultValue: 3,
              min: 1,
              max: 12,
            },
            _introLinks({ name: 'buttons', label: 'Button (Optional)', maxRows: 1 }),
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

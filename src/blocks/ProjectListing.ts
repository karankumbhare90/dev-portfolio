import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const ProjectListing: Block = {
  slug: 'projectListing',
  labels: {
    singular: 'Project Listing',
    plural: 'Project Listings',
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
              label: 'No of Projects to Display',
              type: 'number',
              defaultValue: 4,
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

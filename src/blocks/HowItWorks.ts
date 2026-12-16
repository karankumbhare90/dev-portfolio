import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const HowItWorks: Block = {
  slug: 'howItWorks',
  labels: {
    singular: 'How It Works (Process)',
    plural: 'How It Works (Process)',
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
              name: 'steps',
              label: 'Process Steps',
              type: 'array',
              fields: [
                {
                  name: 'title',
                  label: 'Step Title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'description',
                  label: 'Description',
                  type: 'textarea',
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

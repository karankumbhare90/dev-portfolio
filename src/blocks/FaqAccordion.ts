import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const FaqAccordion: Block = {
  slug: 'faqAccordion',
  labels: {
    singular: 'FAQ Accordion',
    plural: 'FAQ Accordions',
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
              name: 'items',
              label: 'FAQ Items',
              type: 'array',
              fields: [
                {
                  name: 'question',
                  label: 'Question',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'answer',
                  label: 'Answer',
                  type: 'textarea',
                  required: true,
                },
              ],
            },
            _introLinks(),
          ],
        },
        componentSettingsTab({ defaultTextAlign: 'center' }),
      ],
    },
  ],
}

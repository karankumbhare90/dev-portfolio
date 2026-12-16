import type { Block } from 'payload'
import { BlocksFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

const RteQuoteBlock: Block = {
  slug: 'quoteCard',
  labels: {
    singular: 'Quote Card',
    plural: 'Quote Cards',
  },
  fields: [
    {
      name: 'label',
      label: 'Label (Eyebrow)',
      type: 'text',
      admin: {
        placeholder: 'e.g. HOW I WORK',
      },
    },
    {
      name: 'quote',
      label: 'Quote',
      type: 'textarea',
      required: true,
    },
    {
      name: 'author',
      label: 'Author / Attribution',
      type: 'text',
      admin: {
        placeholder: 'e.g. — Karan Kumbhare, Frontend Developer',
      },
    },
  ],
}

export const Text: Block = {
  slug: 'text',
  labels: {
    singular: 'Text',
    plural: 'Text Blocks',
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
              name: 'content',
              label: 'Content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ defaultFeatures }) => [
                  ...defaultFeatures,
                  BlocksFeature({ blocks: [RteQuoteBlock] }),
                ],
              }),
            },
            _introLinks(),
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const TextWithImage: Block = {
  slug: 'textWithImage',
  labels: {
    singular: 'Text with Image',
    plural: 'Text with Images',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'image',
              label: 'Image',
              type: 'upload',
              relationTo: 'media',
            },
            ..._introText(),
            {
              name: 'content',
              label: 'Content (Checklist)',
              type: 'richText',
            },
            _introLinks({ name: 'buttons', label: 'Buttons (Max 2)', maxRows: 2 }),
          ],
        },
        componentSettingsTab({
          extraFields: [
            {
              name: 'imagePosition',
              dbName: 'img_pos',
              label: 'Image Position',
              type: 'select',
              defaultValue: 'left',
              options: [
                { label: 'Left', value: 'left' },
                { label: 'Right', value: 'right' },
              ],
            },
          ],
        }),
      ],
    },
  ],
}

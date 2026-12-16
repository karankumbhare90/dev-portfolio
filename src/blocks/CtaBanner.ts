import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const CtaBanner: Block = {
  slug: 'ctaBanner',
  labels: {
    singular: 'CTA Banner',
    plural: 'CTA Banners',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            ..._introText(),
            _introLinks({ name: 'buttons', label: 'Buttons (Max 2)', maxRows: 2 }),
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

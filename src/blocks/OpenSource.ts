import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS } from '@/fields/multiUrlPicker'
import { _introText } from '@/fields/introText'
import { componentSettingsTab } from '@/fields/componentSettings'

export const OpenSource: Block = {
  slug: 'openSource',
  labels: {
    singular: 'Open Source',
    plural: 'Open Source',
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
              name: 'highlights',
              label: 'Highlight Cards (Top Row)',
              type: 'array',
      fields: [
        { name: 'label', label: 'Label (Eyebrow)', type: 'text' },
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'linkLabel', label: 'Link Label', type: 'text' },
        { name: 'url', label: 'URL', type: 'text' },
      ],
    },
    {
      name: 'profiles',
      label: 'Profile Cards (Bottom Row)',
      type: 'array',
      fields: [
        {
          name: 'icon',
          dbName: 'ico',
          label: 'Icon (Lucide)',
          type: 'select',
          options: LUCIDE_ICON_OPTIONS,
          admin: { isClearable: true },
        },
        { name: 'title', label: 'Title', type: 'text', required: true },
        { name: 'handle', label: 'Handle / URL Text', type: 'text' },
        { name: 'buttonLabel', label: 'Button Label', type: 'text', defaultValue: 'View Profile' },
        { name: 'url', label: 'URL', type: 'text', required: true },
      ],
    },
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

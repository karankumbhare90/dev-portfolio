import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS, multiUrlPicker } from '@/fields/multiUrlPicker'
import { _introText } from '@/fields/introText'
import { componentSettingsTab } from '@/fields/componentSettings'

export const ServicesGrid: Block = {
  slug: 'servicesGrid',
  labels: {
    singular: 'Services Grid',
    plural: 'Services Grids',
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
              name: 'cards',
              label: 'Cards',
              type: 'array',
      fields: [
        {
          name: 'icon',
          dbName: 'ico',
          label: 'Icon (Lucide)',
          type: 'select',
          options: LUCIDE_ICON_OPTIONS,
          admin: {
            isClearable: true,
          },
        },
        {
          name: 'heading',
          label: 'Heading',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
        },
        multiUrlPicker('link', 'Link (Optional)', {
          includeIcon: false,
          maxRows: 1,
        }),
      ],
    },
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

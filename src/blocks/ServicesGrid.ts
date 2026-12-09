import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS, multiUrlPicker } from '@/fields/multiUrlPicker'

export const ServicesGrid: Block = {
  slug: 'servicesGrid',
  labels: {
    singular: 'Services Grid',
    plural: 'Services Grids',
  },
  fields: [
    {
      name: 'subheading',
      label: 'Subheading',
      type: 'text',
    },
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
      name: 'description',
      label: 'Description',
      type: 'textarea',
    },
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
}

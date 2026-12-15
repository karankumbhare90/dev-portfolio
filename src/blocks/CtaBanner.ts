import type { Block } from 'payload'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

export const CtaBanner: Block = {
  slug: 'ctaBanner',
  labels: {
    singular: 'CTA Banner',
    plural: 'CTA Banners',
  },
  fields: [
    {
      name: 'heading',
      label: 'Heading',
      type: 'text',
      required: true,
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
      name: 'textAlign',
      dbName: 'txt_align',
      label: 'Text Alignment',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left (Dark Navy Banner)', value: 'left' },
        { label: 'Center (Soft Accent Card)', value: 'center' },
        { label: 'Right (Soft Accent Card)', value: 'right' },
      ],
    },
    multiUrlPicker('buttons', 'Buttons (Max 2)', {
      includeIcon: false,
      includeButtonStyle: true,
      maxRows: 2,
    }),
  ],
}

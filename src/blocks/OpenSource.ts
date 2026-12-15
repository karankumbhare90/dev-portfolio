import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS } from '@/fields/multiUrlPicker'

export const OpenSource: Block = {
  slug: 'openSource',
  labels: {
    singular: 'Open Source',
    plural: 'Open Source',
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
}

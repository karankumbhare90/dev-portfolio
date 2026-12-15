import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS } from '@/fields/multiUrlPicker'

export const Timeline: Block = {
  slug: 'timeline',
  labels: {
    singular: 'Experience & Education Timeline',
    plural: 'Experience & Education Timelines',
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
      name: 'experienceTitle',
      label: 'Experience Column Title',
      type: 'text',
      defaultValue: 'Experience',
    },
    {
      name: 'experienceItems',
      label: 'Experience Items',
      type: 'array',
      fields: [
        { name: 'date', label: 'Date', type: 'text', required: true },
        { name: 'title', label: 'Role & Company', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ],
    },
    {
      name: 'educationTitle',
      label: 'Education Column Title',
      type: 'text',
      defaultValue: 'Education',
    },
    {
      name: 'educationItems',
      label: 'Education Items',
      type: 'array',
      fields: [
        { name: 'date', label: 'Date', type: 'text', required: true },
        { name: 'title', label: 'Degree & Institution', type: 'text', required: true },
        { name: 'description', label: 'Description', type: 'textarea' },
      ],
    },
    {
      name: 'achievements',
      label: 'Achievements Strip',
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
        { name: 'description', label: 'Description', type: 'text' },
      ],
    },
  ],
}

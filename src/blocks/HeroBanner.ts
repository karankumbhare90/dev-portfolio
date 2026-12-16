import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS, multiUrlPicker } from '@/fields/multiUrlPicker'
import { componentSettingsTab } from '@/fields/componentSettings'

export const HeroBanner: Block = {
  slug: 'heroBanner',
  labels: {
    singular: 'Hero Banner',
    plural: 'Hero Banners',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'availabilityBadge',
              label: 'Availability Badge',
              type: 'text',
            },
    {
      name: 'label',
      label: 'Label (Eyebrow)',
      type: 'text',
    },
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
      defaultValue: 'h1',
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
      type: 'richText',
    },
    multiUrlPicker('buttons', 'Buttons', {
      includeIcon: false,
      includeButtonStyle: true,
      maxRows: 3,
    }),
    {
      name: 'fileTitle',
      label: 'File Title',
      type: 'text',
    },
    {
      name: 'fileBadge',
      label: 'File Badge',
      type: 'text',
      defaultValue: 'Sample',
    },
    {
      name: 'fileCode',
      label: 'File Code',
      type: 'textarea',
    },
    {
      name: 'technologies',
      label: 'Technologies List',
      type: 'array',
      fields: [
        {
          name: 'techName',
          label: 'Tech Name',
          type: 'text',
          required: true,
        },
        {
          name: 'techIcon',
          dbName: 'ico',
          label: 'Tech Icon',
          type: 'select',
          options: LUCIDE_ICON_OPTIONS,
          admin: {
            isClearable: true,
          },
        },
      ],
    },
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

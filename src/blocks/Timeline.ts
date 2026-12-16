import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS } from '@/fields/multiUrlPicker'
import { _introText } from '@/fields/introText'
import { _introLinks } from '@/fields/introLinks'
import { componentSettingsTab } from '@/fields/componentSettings'

export const Timeline: Block = {
  slug: 'timeline',
  labels: {
    singular: 'Experience & Education Timeline',
    plural: 'Experience & Education Timelines',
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
            _introLinks(),
          ],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

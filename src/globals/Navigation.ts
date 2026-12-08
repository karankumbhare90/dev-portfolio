import type { GlobalConfig } from 'payload'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Navigation',
  admin: {
    group: 'Website Configuration',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Main Navigation',
          fields: [multiUrlPicker('mainLinks', 'Main Navigation Links')],
        },
        {
          label: 'Social Media',
          fields: [multiUrlPicker('socialLinks', 'Social Media Links')],
        },
      ],
    },
  ],
}

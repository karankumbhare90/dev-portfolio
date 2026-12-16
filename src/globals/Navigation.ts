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
  hooks: {
    afterChange: [
      async () => {
        try {
          const { revalidateTag } = await import('next/cache')
          revalidateTag('navigation')
        } catch {
          // Ignore outside Next.js request/cache context
        }
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Main Navigation',
          fields: [multiUrlPicker('mainLinks', 'Main Navigation Links', { includeIcon: false })],
        },
        {
          label: 'Top Header Link',
          fields: [
            multiUrlPicker('topHeaderLinks', 'Top Header Links (Max 2)', {
              includeIcon: false,
              includeButtonStyle: true,
              maxRows: 2,
            }),
          ],
        },
        {
          label: 'Social Media',
          fields: [multiUrlPicker('socialLinks', 'Social Media Links', { includeIcon: true })],
        },
      ],
    },
  ],
}

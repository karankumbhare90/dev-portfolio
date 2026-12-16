import type { GlobalConfig } from 'payload'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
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
          revalidateTag('footer')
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
          label: 'General Settings',
          fields: [
            {
              name: 'footerLogo',
              label: 'Footer Logo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'title',
              label: 'Title',
              type: 'text',
            },
            {
              name: 'description',
              label: 'Description',
              type: 'textarea',
            },
            {
              name: 'copyrightText',
              label: 'Copyright Text',
              type: 'text',
              defaultValue: '© 2026 Karan Kumbhare. Built with Next.js.',
            },
            {
              name: 'openRoles',
              label: 'Open Roles',
              type: 'textarea',
              defaultValue: 'Available for Frontend roles',
            },
          ],
        },
        {
          label: 'Links',
          fields: [
            {
              name: 'footerLinks',
              label: 'Footer Links',
              type: 'array',
              fields: [
                {
                  name: 'heading',
                  label: 'Column Heading',
                  type: 'text',
                  required: true,
                },
                multiUrlPicker('links', 'Links'),
              ],
            },
            {
              name: 'footerLeftText',
              label: 'Footer Left Text',
              type: 'text',
              defaultValue: 'Tools: React, Next.js, TypeScript, Shopify, Payload CMS',
            },
            multiUrlPicker('footerRightLinks', 'Footer Right Links'),
          ],
        },
      ],
    },
  ],
}

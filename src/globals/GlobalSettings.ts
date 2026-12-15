import type { GlobalConfig } from 'payload'

export const GlobalSettings: GlobalConfig = {
  slug: 'global-settings',
  label: 'Global Settings',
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
          revalidateTag('global-settings')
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
              name: 'siteName',
              label: 'Site Name',
              type: 'text',
              required: true,
              defaultValue: 'Karan Kumbhare',
            },
            {
              name: 'logo',
              label: 'Logo',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'favicon',
              label: 'Fav Icon',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'llmText',
              label: 'LLM Text',
              type: 'richText',
            },
          ],
        },
        {
          label: 'Default SEO',
          fields: [
            {
              name: 'metaTitle',
              label: 'Global Meta Title',
              type: 'text',
            },
            {
              name: 'metaDescription',
              label: 'Global Meta Description',
              type: 'textarea',
            },
            {
              name: 'metaKeywords',
              label: 'Global Meta Keywords',
              type: 'text',
            },
            {
              name: 'socialSetting',
              label: 'Social Setting',
              type: 'group',
              fields: [
                {
                  name: 'ogTitle',
                  label: 'Global OG Title',
                  type: 'text',
                },
                {
                  name: 'ogDescription',
                  label: 'Global OG Description',
                  type: 'textarea',
                },
                {
                  name: 'ogImage',
                  label: 'Global OG Image',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
        {
          label: 'Scripts',
          fields: [
            {
              name: 'headerScript',
              label: 'Header Script',
              type: 'code',
              admin: {
                language: 'html',
                description: 'Injected inside <head> on every page.',
              },
            },
            {
              name: 'afterOpeningBodyScripts',
              label: 'After opening body scripts',
              type: 'code',
              admin: {
                language: 'html',
                description: 'Injected right after the opening <body> tag.',
              },
            },
            {
              name: 'beforeClosingBodyScripts',
              label: 'Before closing body scripts',
              type: 'code',
              admin: {
                language: 'html',
                description: 'Injected right before the closing </body> tag.',
              },
            },
            {
              name: 'googleTagManager',
              label: 'Google Tag Manager',
              type: 'code',
              admin: {
                language: 'html',
                description: 'Paste Google Tag Manager script without <script> tag.',
              },
            },
          ],
        },
        {
          label: 'Contact Information',
          fields: [
            {
              name: 'companyName',
              label: 'Company Name',
              type: 'text',
            },
            {
              name: 'address',
              label: 'Address',
              type: 'richText',
            },
            {
              name: 'emailAddress',
              label: 'Email Address',
              type: 'email',
            },
            {
              name: 'phoneNumber',
              label: 'Phone Number',
              type: 'text',
            },
            {
              name: 'mobileNumber',
              label: 'Mobile Number',
              type: 'text',
            },
            {
              name: 'shortLocation',
              label: 'Short Location',
              type: 'text',
              defaultValue: 'Surat, Gujarat',
            },
            {
              name: 'mapIframeUrl',
              label: 'Map Iframe URL',
              type: 'text',
            },
          ],
        },
      ],
    },
  ],
}

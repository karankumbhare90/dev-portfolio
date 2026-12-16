import type { Block } from 'payload'
import { _introText } from '@/fields/introText'
import { componentSettingsTab } from '@/fields/componentSettings'

export const ContactUs: Block = {
  slug: 'contactUs',
  labels: {
    singular: 'Contact Us',
    plural: 'Contact Us',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [..._introText()],
        },
        componentSettingsTab(),
      ],
    },
  ],
}

import type { Block } from 'payload'
import { LUCIDE_ICON_OPTIONS } from '@/fields/multiUrlPicker'
import { _introText } from '@/fields/introText'
import { componentSettingsTab } from '@/fields/componentSettings'

export const ToolsTechnology: Block = {
  slug: 'toolsTechnology',
  labels: {
    singular: 'Tools & Technology',
    plural: 'Tools & Technologies',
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
              name: 'cards',
              label: 'Category Cards',
              type: 'array',
              fields: [
                {
                  name: 'icon',
                  dbName: 'ico',
                  label: 'Icon (Lucide)',
                  type: 'select',
                  options: LUCIDE_ICON_OPTIONS,
                  admin: {
                    isClearable: true,
                  },
                },
                {
                  name: 'heading',
                  label: 'Category Title',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'tools',
                  label: 'Tools / Technologies',
                  type: 'array',
                  fields: [
                    {
                      name: 'icon',
                      dbName: 'ico',
                      label: 'Icon (Lucide)',
                      type: 'select',
                      options: LUCIDE_ICON_OPTIONS,
                      admin: {
                        isClearable: true,
                      },
                    },
                    {
                      name: 'label',
                      label: 'Tool Name',
                      type: 'text',
                      required: true,
                    },
                  ],
                },
                {
                  name: 'proficiency',
                  label: 'Proficiency Label',
                  type: 'text',
                  admin: {
                    description: 'e.g. Proficient, Working Knowledge',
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

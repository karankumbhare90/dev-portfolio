import type { Field } from 'payload'

export const LUCIDE_ICON_OPTIONS = [
  { label: 'GitHub', value: 'Github' },
  { label: 'LinkedIn', value: 'Linkedin' },
  { label: 'Code / LeetCode', value: 'Code2' },
  { label: 'Globe / Website', value: 'Globe' },
  { label: 'Mail / Email', value: 'Mail' },
  { label: 'Phone', value: 'Phone' },
  { label: 'MapPin / Location', value: 'MapPin' },
  { label: 'External Link', value: 'ExternalLink' },
  { label: 'Arrow Right', value: 'ArrowRight' },
  { label: 'FileText / Resume', value: 'FileText' },
  { label: 'Briefcase / Work', value: 'Briefcase' },
  { label: 'Folder / Project', value: 'Folder' },
  { label: 'Layers / Stack', value: 'Layers' },
  { label: 'Terminal', value: 'Terminal' },
  { label: 'Cpu', value: 'Cpu' },
  { label: 'Zap / Performance', value: 'Zap' },
  { label: 'Shield', value: 'Shield' },
  { label: 'Twitter / X', value: 'Twitter' },
  { label: 'Youtube', value: 'Youtube' },
  { label: 'Instagram', value: 'Instagram' },
]

export interface MultiUrlPickerOptions {
  includeIcon?: boolean
  includeButtonStyle?: boolean
  maxRows?: number
}

/**
 * Reusable Multi URL Picker field array:
 * supports picking any existing Page, Blog Post, Project, Media, or External URL.
 */
export function multiUrlPicker(
  name: string,
  label: string,
  options: MultiUrlPickerOptions = { includeIcon: false },
): Field {
  const fields: Field[] = [
    {
      name: 'label',
      label: 'Label',
      type: 'text',
      required: true,
    },
    ...(options.includeIcon === true
      ? [
          {
            name: 'icon',
            label: 'Icon (Lucide)',
            type: 'select',
            options: LUCIDE_ICON_OPTIONS,
            admin: {
              isClearable: true,
            },
          } satisfies Field,
        ]
      : []),
    {
      name: 'linkType',
      label: 'Link Type',
      type: 'radio',
      defaultValue: 'internal',
      options: [
        { label: 'Internal (Page / Media)', value: 'internal' },
        { label: 'External URL', value: 'external' },
      ],
      admin: {
        layout: 'horizontal',
      },
    },
    {
      name: 'internalLink',
      label: 'Internal Page / Media',
      type: 'relationship',
      relationTo: ['pages', 'blog-posts', 'projects', 'media'],
      admin: {
        condition: (_, siblingData) => siblingData?.linkType !== 'external',
      },
    },
    {
      name: 'link',
      label: 'External URL',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.linkType === 'external',
      },
    },
    {
      name: 'linkTitle',
      label: 'Link Title',
      type: 'text',
    },
    ...(options.includeButtonStyle === true
      ? [
          {
            name: 'buttonStyle',
            label: 'Button Style',
            type: 'select',
            defaultValue: 'primary',
            options: [
              { label: 'Primary', value: 'primary' },
              { label: 'Secondary', value: 'secondary' },
            ],
          } satisfies Field,
        ]
      : []),
    {
      name: 'openInNewTab',
      label: 'Open in New Tab',
      type: 'checkbox',
      defaultValue: false,
    },
  ]

  return {
    name,
    label,
    type: 'array',
    ...(options.maxRows ? { maxRows: options.maxRows } : {}),
    fields,
  }
}

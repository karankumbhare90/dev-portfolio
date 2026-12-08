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

/**
 * Reusable Multi URL Picker field array:
 * contains label, searchable Lucide icon select, link, linkTitle, and openInNewTab.
 */
export function multiUrlPicker(name: string, label: string): Field {
  return {
    name,
    label,
    type: 'array',
    fields: [
      {
        name: 'label',
        label: 'Label',
        type: 'text',
        required: true,
      },
      {
        name: 'icon',
        label: 'Icon (Lucide)',
        type: 'select',
        options: LUCIDE_ICON_OPTIONS,
        admin: {
          isClearable: true,
        },
      },
      {
        name: 'link',
        label: 'Link',
        type: 'text',
        required: true,
      },
      {
        name: 'linkTitle',
        label: 'Link Title',
        type: 'text',
      },
      {
        name: 'openInNewTab',
        label: 'Open in New Tab',
        type: 'checkbox',
        defaultValue: false,
      },
    ],
  }
}

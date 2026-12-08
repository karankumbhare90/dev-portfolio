import type { Block } from 'payload'

export const HeroBanner: Block = {
  slug: 'heroBanner',
  labels: {
    singular: 'Hero Banner',
    plural: 'Hero Banners',
  },
  fields: [
    {
      name: 'availabilityBadge',
      label: 'Availability Badge',
      type: 'text',
      defaultValue: 'Open to Frontend roles',
    },
    {
      name: 'headline',
      label: 'Headline',
      type: 'text',
      required: true,
    },
    {
      name: 'subheadline',
      label: 'Subheadline',
      type: 'textarea',
    },
    {
      name: 'primaryCtaLabel',
      label: 'Primary CTA Label',
      type: 'text',
    },
    {
      name: 'primaryCtaUrl',
      label: 'Primary CTA URL',
      type: 'text',
    },
    {
      name: 'secondaryCtaLabel',
      label: 'Secondary CTA Label',
      type: 'text',
    },
    {
      name: 'image',
      label: 'Image',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}

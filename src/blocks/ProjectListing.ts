import type { Block } from 'payload'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

export const ProjectListing: Block = {
  slug: 'projectListing',
  labels: {
    singular: 'Project Listing',
    plural: 'Project Listings',
  },
  fields: [
    {
      name: 'subheading',
      label: 'Subheading',
      type: 'text',
    },
    {
      name: 'heading',
      label: 'Heading',
      type: 'text',
    },
    {
      name: 'headingSize',
      label: 'Heading Size',
      type: 'select',
      defaultValue: 'h2',
      options: [
        { label: 'H1', value: 'h1' },
        { label: 'H2', value: 'h2' },
        { label: 'H3', value: 'h3' },
        { label: 'H4', value: 'h4' },
        { label: 'H5', value: 'h5' },
        { label: 'H6', value: 'h6' },
      ],
    },
    {
      name: 'description',
      label: 'Description',
      type: 'textarea',
    },
    {
      name: 'limit',
      label: 'No of Projects to Display',
      type: 'number',
      defaultValue: 4,
      min: 1,
      max: 12,
    },
    multiUrlPicker('buttons', 'Button (Optional)', {
      includeIcon: false,
      includeButtonStyle: true,
      maxRows: 1,
    }),
  ],
}

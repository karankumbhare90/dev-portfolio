import type { Block } from 'payload'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

export const TextWithImage: Block = {
  slug: 'textWithImage',
  labels: {
    singular: 'Text with Image',
    plural: 'Text with Images',
  },
  fields: [
    {
      name: 'image',
      label: 'Image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'imagePosition',
      dbName: 'img_pos',
      label: 'Image Position',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    },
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
      name: 'content',
      label: 'Content (Checklist)',
      type: 'richText',
    },
    multiUrlPicker('buttons', 'Buttons (Max 2)', {
      includeIcon: false,
      includeButtonStyle: true,
      maxRows: 2,
    }),
  ],
}

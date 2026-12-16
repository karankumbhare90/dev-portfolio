import type { Field } from 'payload'

export interface IntroTextOptions {
  defaultHeadingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export function _introText(options: IntroTextOptions = {}): Field[] {
  const { defaultHeadingSize = 'h2' } = options

  return [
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
      defaultValue: defaultHeadingSize,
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
  ]
}

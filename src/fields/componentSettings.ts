import type { Field, Tab } from 'payload'

export interface ComponentSettingsOptions {
  extraFields?: Field[]
  defaultBackgroundColor?: 'cream' | 'white'
  defaultTextAlign?: 'left' | 'center' | 'right'
}

export function componentSettingsTab(options: ComponentSettingsOptions = {}): Tab {
  const {
    extraFields = [],
    defaultBackgroundColor = 'cream',
    defaultTextAlign = 'left',
  } = options

  return {
    label: 'Setting',
    fields: [
      {
        name: 'backgroundColor',
        dbName: 'bg_color',
        label: 'Background Color',
        type: 'select',
        defaultValue: defaultBackgroundColor,
        options: [
          { label: 'Cream', value: 'cream' },
          { label: 'White', value: 'white' },
        ],
      },
      {
        name: 'textAlign',
        dbName: 'txt_align',
        label: 'Text Alignment',
        type: 'select',
        defaultValue: defaultTextAlign,
        options: [
          { label: 'Left', value: 'left' },
          { label: 'Center', value: 'center' },
          { label: 'Right', value: 'right' },
        ],
      },
      {
        name: 'hideComponent',
        label: 'Hide Component',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'customClass',
        label: 'Custom Class',
        type: 'text',
      },
      {
        name: 'sectionId',
        label: 'Section ID',
        type: 'text',
      },
      ...extraFields,
    ],
  }
}

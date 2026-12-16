import type { Field } from 'payload'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

export interface IntroLinksOptions {
  name?: string
  label?: string
  maxRows?: number
}

export function _introLinks(options: IntroLinksOptions = {}): Field {
  const { name = 'buttons', label = 'Buttons / Links', maxRows = 2 } = options
  return multiUrlPicker(name, label, { maxRows, includeButtonStyle: true })
}

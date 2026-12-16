import { describe, it, expect } from 'vitest'
import { GlobalSettings } from '@/globals/GlobalSettings'
import { Navigation } from '@/globals/Navigation'
import { Footer } from '@/globals/Footer'

describe('Website Configuration Globals', () => {
  it('groups GlobalSettings, Navigation, and Footer under Website Configuration', () => {
    expect(GlobalSettings.admin?.group).toBe('Website Configuration')
    expect(Navigation.admin?.group).toBe('Website Configuration')
    expect(Footer.admin?.group).toBe('Website Configuration')
  })

  it('defines General Settings, Default SEO, Scripts, and Contact Information tabs in GlobalSettings', () => {
    const tabsField = GlobalSettings.fields[0]
    expect(tabsField.type).toBe('tabs')
    if (tabsField.type === 'tabs') {
      const tabLabels = tabsField.tabs.map((t) => t.label)
      expect(tabLabels).toEqual([
        'General Settings',
        'Default SEO',
        'Scripts',
        'Contact Information',
      ])
    }
  })

  it('defines Main Navigation, Top Header Link, and Social Media tabs in Navigation', () => {
    const tabsField = Navigation.fields[0]
    expect(tabsField.type).toBe('tabs')
    if (tabsField.type === 'tabs') {
      expect(tabsField.tabs.map((t) => t.label)).toEqual([
        'Main Navigation',
        'Top Header Link',
        'Social Media',
      ])
    }
  })

  it('defines General Settings and Links tabs in Footer', () => {
    const tabsField = Footer.fields[0]
    expect(tabsField.type).toBe('tabs')
    if (tabsField.type === 'tabs') {
      expect(tabsField.tabs.map((t) => t.label)).toEqual(['General Settings', 'Links'])
    }
  })
})

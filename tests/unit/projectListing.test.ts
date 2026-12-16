import { describe, it, expect } from 'vitest'
import { ProjectListingPage } from '@/globals/ProjectListingPage'

describe('ProjectListingPage settings', () => {
  it('defines Project Listing Settings tab with filter, search, layout, and projectsPerPage', () => {
    const tabsField = ProjectListingPage.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    if (tabsField && tabsField.type === 'tabs') {
      const settingsTab = tabsField.tabs[0]
      expect(settingsTab.label).toBe('Project Listing Settings')
      const fieldNames = settingsTab.fields.map((f) => ('name' in f ? f.name : '')).filter(Boolean)
      expect(fieldNames).toEqual([
        'subheading',
        'heading',
        'description',
        'enableFilter',
        'enableSearchBar',
        'listingLayout',
        'projectsPerPage',
      ])
    }
  })
})

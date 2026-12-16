import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { OpenSource } from '@/blocks/OpenSource'
import { OpenSourceBlock } from '@/components/blocks/OpenSourceBlock'

describe('OpenSource block & component', () => {
  it('defines subheading, heading, headingSize, description, highlights, and profiles', () => {
    const tabsField = OpenSource.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const contentTab =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
        : undefined
    const fieldNames = (contentTab?.fields || [])
      .map((f) => ('name' in f ? f.name : ''))
      .filter(Boolean)
    expect(fieldNames).toEqual(
      expect.arrayContaining([
        'subheading',
        'heading',
        'headingSize',
        'description',
        'highlights',
        'profiles',
      ]),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(OpenSourceBlock, {
        subheading: null,
        heading: null,
        description: null,
        highlights: null,
        profiles: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders highlights and profiles when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(OpenSourceBlock, {
        subheading: 'OPEN SOURCE',
        heading: 'Code in public.',
        description: 'Follow my repositories.',
        highlights: [
          {
            label: 'GITHUB REPOSITORIES',
            title: 'Public Projects & Code',
            linkLabel: 'github.com/karankumbhare90',
            url: 'https://github.com/karankumbhare90',
          },
        ],
        profiles: [
          {
            icon: 'Github',
            title: 'GitHub',
            handle: 'github.com/karankumbhare90',
            buttonLabel: 'View Profile',
            url: 'https://github.com/karankumbhare90',
          },
        ],
      }),
    )
    expect(html).toContain('OPEN SOURCE')
    expect(html).toContain('Public Projects &amp; Code')
    expect(html).toContain('View Profile')
  })
})

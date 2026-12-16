import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { ServicesGrid } from '@/blocks/ServicesGrid'
import { ServicesGridBlock } from '@/components/blocks/ServicesGridBlock'

describe('ServicesGrid block & component', () => {
  it('defines subheading, heading, headingSize, description, and cards', () => {
    const tabsField = ServicesGrid.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const contentTab =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
        : undefined
    const fieldNames = (contentTab?.fields || [])
      .map((f) => ('name' in f ? f.name : ''))
      .filter(Boolean)
    expect(fieldNames).toEqual(
      expect.arrayContaining(['subheading', 'heading', 'headingSize', 'description', 'cards']),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(ServicesGridBlock, {
        subheading: null,
        heading: null,
        description: null,
        cards: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders subheading, heading, description, and service cards when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(ServicesGridBlock, {
        subheading: 'WHAT I DO',
        heading: 'How I contribute to engineering teams.',
        headingSize: 'h2',
        description: 'Focused frontend execution.',
        cards: [
          {
            icon: 'Code2',
            heading: 'React & Next.js Apps',
            description: 'Building modular SPAs and App Router applications.',
          },
          {
            icon: 'Zap',
            heading: 'TypeScript & Performance',
            description: 'Strict typing and fast renders.',
          },
        ],
      }),
    )
    expect(html).toContain('WHAT I DO')
    expect(html).toContain('How I contribute to engineering teams.')
    expect(html).toContain('React &amp; Next.js Apps')
    expect(html).toContain('TypeScript &amp; Performance')
  })
})

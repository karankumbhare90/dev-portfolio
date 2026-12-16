import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { StatsCounters } from '@/blocks/StatsCounters'
import { StatsCountersBlock } from '@/components/blocks/StatsCountersBlock'

describe('StatsCounters block & component', () => {
  it('defines heading, headingSize, subheading, description, content, and cards in Payload block', () => {
    const tabsField = StatsCounters.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const contentTab =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
        : undefined
    const fieldNames = (contentTab?.fields || [])
      .map((f) => ('name' in f ? f.name : ''))
      .filter(Boolean)
    expect(fieldNames).toEqual([
      'heading',
      'headingSize',
      'subheading',
      'description',
      'content',
      'cards',
      'buttons',
    ])
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(StatsCountersBlock, {
        heading: null,
        subheading: null,
        description: null,
        contentText: null,
        cards: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders heading, subheading, description, content, and stat cards when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(StatsCountersBlock, {
        subheading: 'HIGHLIGHTS',
        heading: 'Key Highlights',
        headingSize: 'h2',
        description: 'Measured experience and shipped work.',
        contentText: 'Real numbers only.',
        cards: [
          {
            cardHeading: '1y 10m',
            description: 'Experience',
            content: 'Digiwhiz, Ahmedabad',
          },
          {
            cardHeading: '10+',
            description: 'Shopify Liquid Sections',
            content: 'OS 2.0 migration',
          },
        ],
      }),
    )
    expect(html).toContain('HIGHLIGHTS')
    expect(html).toContain('Key Highlights')
    expect(html).toContain('Real numbers only.')
    expect(html).toContain('1y 10m')
    expect(html).toContain('Digiwhiz, Ahmedabad')
    expect(html).toContain('10+')
  })
})

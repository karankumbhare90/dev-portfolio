import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { HowItWorks } from '@/blocks/HowItWorks'
import { HowItWorksBlock } from '@/components/blocks/HowItWorksBlock'

describe('HowItWorks block & component', () => {
  it('defines subheading, heading, headingSize, description, and steps', () => {
    const tabsField = HowItWorks.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const contentTab =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
        : undefined
    const fieldNames = (contentTab?.fields || [])
      .map((f) => ('name' in f ? f.name : ''))
      .filter(Boolean)
    expect(fieldNames).toEqual(
      expect.arrayContaining(['subheading', 'heading', 'headingSize', 'description', 'steps']),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(HowItWorksBlock, {
        subheading: null,
        heading: null,
        description: null,
        steps: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders numbered steps when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(HowItWorksBlock, {
        subheading: 'MY PROCESS',
        heading: 'How I take a feature to production.',
        description: 'A repeatable three-step workflow.',
        steps: [
          { title: 'Understand & Plan', description: 'Clarify edge cases.' },
          { title: 'Build in React / Next.js', description: 'Compose accessible components.' },
          { title: 'Test, Ship & Iterate', description: 'Verify keyboard flow.' },
        ],
      }),
    )
    expect(html).toContain('MY PROCESS')
    expect(html).toContain('Understand &amp; Plan')
    expect(html).toContain('Build in React / Next.js')
    expect(html).toContain('Test, Ship &amp; Iterate')
  })
})

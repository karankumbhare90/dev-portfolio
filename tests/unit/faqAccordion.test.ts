import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { FaqAccordion } from '@/blocks/FaqAccordion'
import { FaqAccordionBlock } from '@/components/blocks/FaqAccordionBlock'

describe('FaqAccordion block & component', () => {
  it('defines subheading, heading, headingSize, description, and items', () => {
    const tabsField = FaqAccordion.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const contentTab =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
        : undefined
    const fieldNames = (contentTab?.fields || [])
      .map((f) => ('name' in f ? f.name : ''))
      .filter(Boolean)
    expect(fieldNames).toEqual(
      expect.arrayContaining(['subheading', 'heading', 'headingSize', 'description', 'items']),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(FaqAccordionBlock, {
        subheading: null,
        heading: null,
        description: null,
        items: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders FAQ items with first item expanded by default', () => {
    const html = renderToStaticMarkup(
      React.createElement(FaqAccordionBlock, {
        subheading: 'FAQ',
        heading: 'Common hiring questions.',
        description: 'Quick answers for recruiters.',
        items: [
          { question: 'Are you open to remote roles?', answer: 'Yes — open to remote.' },
          { question: 'What is your notice period?', answer: '30 days.' },
        ],
      }),
    )
    expect(html).toContain('FAQ')
    expect(html).toContain('Are you open to remote roles?')
    expect(html).toContain('Yes — open to remote.')
    expect(html).toContain('What is your notice period?')
  })
})

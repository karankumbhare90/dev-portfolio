import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { TextWithImage } from '@/blocks/TextWithImage'
import { TextWithImageBlock } from '@/components/blocks/TextWithImageBlock'

describe('TextWithImage block & component', () => {
  it('defines image, subheading, heading, headingSize, description, content, and buttons', () => {
    const tabsField = TextWithImage.fields.find((f) => f.type === 'tabs')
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
        'image',
        'subheading',
        'heading',
        'headingSize',
        'description',
        'content',
        'buttons',
      ]),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(TextWithImageBlock, {
        imageUrl: null,
        subheading: null,
        heading: null,
        description: null,
        checklistItems: null,
        buttons: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders subheading, heading, description, checklist items, and buttons when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(TextWithImageBlock, {
        subheading: 'ABOUT',
        heading: 'Frontend developer who ships, not just prototypes.',
        headingSize: 'h2',
        description: 'Based in Surat, Gujarat.',
        checklistItems: ['Production React/Next.js apps', 'Shopify OS 2.0'],
        buttons: [
          {
            label: 'More About Me',
            linkType: 'external',
            link: '/about',
            buttonStyle: 'secondary',
          },
        ],
      }),
    )
    expect(html).toContain('ABOUT')
    expect(html).toContain('Frontend developer who ships, not just prototypes.')
    expect(html).toContain('Production React/Next.js apps')
    expect(html).toContain('More About Me')
  })

  it('applies right image ordering when imagePosition is right', () => {
    const html = renderToStaticMarkup(
      React.createElement(TextWithImageBlock, {
        imageUrl: '/about.jpg',
        imagePosition: 'right',
        heading: 'Right Image',
      }),
    )
    expect(html).toContain('lg:order-2')
    expect(html).toContain('lg:order-1')
  })
})

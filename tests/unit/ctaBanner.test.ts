import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { CtaBanner } from '@/blocks/CtaBanner'
import { CtaBannerBlock } from '@/components/blocks/CtaBannerBlock'

describe('CtaBanner block & component', () => {
  it('defines heading, headingSize, description, textAlign, and buttons', () => {
    const tabsField = CtaBanner.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const allFields =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.flatMap((t) => ('fields' in t ? t.fields : []))
        : []
    const fieldNames = allFields.map((f) => ('name' in f ? f.name : '')).filter(Boolean)
    expect(fieldNames).toEqual(
      expect.arrayContaining(['heading', 'headingSize', 'description', 'textAlign', 'buttons']),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(CtaBannerBlock, {
        heading: null,
        description: null,
        buttons: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders soft accent card when textAlign is center or right', () => {
    const html = renderToStaticMarkup(
      React.createElement(CtaBannerBlock, {
        heading: 'Download my resume.',
        description: 'Includes 1y 10m experience.',
        textAlign: 'center',
        buttons: [{ label: 'Download CV (PDF)', linkType: 'external', link: '/resume.pdf' }],
      }),
    )
    expect(html).toContain('bg-accent-soft')
    expect(html).toContain('Download my resume.')
  })

  it('renders dark navy banner when textAlign is left', () => {
    const html = renderToStaticMarkup(
      React.createElement(CtaBannerBlock, {
        heading: "Let's build something fast together.",
        description: 'Looking for a Frontend developer.',
        textAlign: 'left',
        buttons: [{ label: 'Hire Me', linkType: 'external', link: '/contact' }],
      }),
    )
    expect(html).toContain('bg-navy')
    expect(html).toContain('Hire Me')
  })
})

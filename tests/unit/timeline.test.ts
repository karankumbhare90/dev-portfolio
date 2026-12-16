import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { Timeline } from '@/blocks/Timeline'
import { TimelineBlock } from '@/components/blocks/TimelineBlock'

describe('Timeline block & component', () => {
  it('defines experience, education, and achievements fields', () => {
    const tabsField = Timeline.fields.find((f) => f.type === 'tabs')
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
        'experienceTitle',
        'experienceItems',
        'educationTitle',
        'educationItems',
        'achievements',
      ]),
    )
  })

  it('returns empty markup when all props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(TimelineBlock, {
        subheading: null,
        heading: null,
        description: null,
        experienceItems: null,
        educationItems: null,
        achievements: null,
      }),
    )
    expect(html).toBe('')
  })

  it('renders experience, education, and achievements when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(TimelineBlock, {
        subheading: 'EXPERIENCE & EDUCATION',
        heading: "Where I've worked and studied.",
        experienceItems: [
          {
            date: 'Aug 2025 – Present',
            title: 'Jr. Frontend Developer — Digiwhiz, Ahmedabad',
            description: 'Shipping production React and Next.js interfaces.',
          },
        ],
        educationItems: [
          {
            date: '2022 – 2025',
            title: 'B.E. Information Technology — GEC Gandhinagar',
            description: 'CGPA 8.55 / 10',
          },
        ],
        achievements: [
          {
            icon: 'Award',
            title: 'B.E. IT — 8.55 CGPA',
            description: 'Government Engineering College, Gandhinagar',
          },
        ],
      }),
    )
    expect(html).toContain('EXPERIENCE &amp; EDUCATION')
    expect(html).toContain('Jr. Frontend Developer — Digiwhiz, Ahmedabad')
    expect(html).toContain('B.E. Information Technology — GEC Gandhinagar')
    expect(html).toContain('B.E. IT — 8.55 CGPA')
  })
})

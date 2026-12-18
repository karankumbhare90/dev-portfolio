import { describe, expect, it } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { ToolsTechnology } from '@/blocks/ToolsTechnology'
import { ToolsTechnologyBlock } from '@/components/blocks/ToolsTechnologyBlock'

describe('ToolsTechnology block & component', () => {
  it('defines intro text, category cards with tools & proficiency, and component settings tab', () => {
    expect(ToolsTechnology.slug).toBe('toolsTechnology')
    const tabsField = ToolsTechnology.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    if (tabsField && 'tabs' in tabsField) {
      expect(tabsField.tabs.length).toBeGreaterThanOrEqual(2)
      const contentFields = tabsField.tabs[0].fields
      expect(contentFields.some((f) => 'name' in f && f.name === 'cards')).toBe(true)
    }
  })

  it('renders category cards, tool pills, proficiency, and common section props', () => {
    const html = renderToStaticMarkup(
      React.createElement(ToolsTechnologyBlock, {
        subheading: 'TOOLS & TECHNOLOGY',
        heading: 'Tools I use every day.',
        description: 'The stack I actually ship with.',
        sectionId: 'tools-stack',
        customClass: 'my-tools-class',
        cards: [
          {
            icon: 'Code2',
            heading: 'Frontend',
            tools: [
              { icon: 'Atom', label: 'React' },
              { label: 'Next.js' },
            ],
            proficiency: 'Proficient',
          },
          {
            icon: 'Database',
            heading: 'Backend & Data',
            tools: [{ label: 'Node.js' }],
            proficiency: 'Working Knowledge',
          },
        ],
      }),
    )

    expect(html).toContain('id="tools-stack"')
    expect(html).toContain('my-tools-class')
    expect(html).toContain('TOOLS &amp; TECHNOLOGY')
    expect(html).toContain('Tools I use every day.')
    expect(html).toContain('Frontend')
    expect(html).toContain('React')
    expect(html).toContain('Next.js')
    expect(html).toContain('Proficient')
    expect(html).toContain('Backend &amp; Data')
    expect(html).toContain('Working Knowledge')
  })

  it('returns null when hideComponent is true', () => {
    const html = renderToStaticMarkup(
      React.createElement(ToolsTechnologyBlock, {
        heading: 'Hidden',
        hideComponent: true,
        cards: [],
      }),
    )
    expect(html).toBe('')
  })
})

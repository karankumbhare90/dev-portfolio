import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { HeroBanner } from '@/blocks/HeroBanner'
import { HeroBannerBlock } from '@/components/blocks/HeroBannerBlock'

describe('HeroBanner block & component', () => {
  it('defines all required fields in HeroBanner Payload block', () => {
    const tabsField = HeroBanner.fields.find((f) => f.type === 'tabs')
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
        'availabilityBadge',
        'label',
        'heading',
        'headingSize',
        'description',
        'buttons',
        'fileTitle',
        'fileBadge',
        'fileCode',
        'technologies',
      ]),
    )
  })

  it('renders HeroBannerBlock without fallbacks when props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(HeroBannerBlock, {
        availabilityBadge: null,
        label: null,
        heading: null,
        descriptionText: null,
        buttons: null,
        fileTitle: null,
        fileCode: null,
        technologies: null,
      }),
    )
    expect(html).not.toContain('Sample')
    expect(html).not.toContain('<pre')
  })

  it('renders heading, code card, buttons, and technologies when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(HeroBannerBlock, {
        availabilityBadge: 'Open to Frontend roles',
        label: 'KARAN KUMBHARE — FRONTEND DEVELOPER',
        heading: 'I build fast, accessible web apps.',
        headingSize: 'h1',
        descriptionText: '1y 10m building production React apps.',
        buttons: [{ label: 'Hire Me', linkType: 'external', link: '/contact', buttonStyle: 'primary' }],
        fileTitle: 'ProjectCard.tsx',
        fileBadge: 'Sample',
        fileCode: 'export function ProjectCard() {}',
        technologies: [{ techName: 'React', techIcon: 'Code2' }],
      }),
    )
    expect(html).toContain('Open to Frontend roles')
    expect(html).toContain('I build fast, accessible web apps.')
    expect(html).toContain('ProjectCard.tsx')
    expect(html).toContain('export function ProjectCard() {}')
    expect(html).toContain('React')
  })

  it('renders ghost button style and icon position', () => {
    const html = renderToStaticMarkup(
      React.createElement(HeroBannerBlock, {
        heading: 'Test',
        buttons: [
          {
            label: 'View Projects',
            linkType: 'external',
            link: '/projects',
            buttonStyle: 'ghost',
            buttonIcon: 'ArrowRight',
            buttonIconPosition: 'right',
          },
        ],
      }),
    )
    expect(html).toContain('View Projects')
    expect(html).toContain('hover:bg-navy-50')
  })

  it('renders technologies marquee with edge gradients and dynamic animationDuration', () => {
    const html = renderToStaticMarkup(
      React.createElement(HeroBannerBlock, {
        heading: 'Test',
        technologies: [
          { techName: 'React', techIcon: 'Atom' },
          { techName: 'Next.js', techIcon: 'Triangle' },
        ],
      }),
    )
    expect(html).toContain('animate-marquee')
    expect(html).toContain('from-background to-transparent')
    expect(html).toContain('animation-duration:16s')
  })
})

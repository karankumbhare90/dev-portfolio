import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'fs'
import path from 'path'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { multiUrlPicker } from '@/fields/multiUrlPicker'

describe('Header & Footer nullable rendering', () => {
  it('renders Header without fallback text when props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(Header, { siteName: null, navLinks: null, topHeaderLinks: null }),
    )
    expect(html).not.toContain('Karan')
    expect(html).not.toContain('Download CV')
    expect(html).not.toContain('Hire Me')
  })

  it('renders Header links and buttons when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(Header, {
        siteName: 'Karan',
        navLinks: [{ label: 'Projects', href: '/projects' }],
        topHeaderLinks: [{ label: 'Hire Me', href: '/contact', buttonStyle: 'primary' }],
      }),
    )
    expect(html).toContain('Karan')
    expect(html).toContain('Projects')
    expect(html).toContain('Hire Me')
  })

  it('renders Footer without fallback text when props are null', () => {
    const html = renderToStaticMarkup(
      React.createElement(Footer, {
        siteName: null,
        description: null,
        copyrightText: null,
        columns: null,
        leftText: null,
        rightLinks: null,
        socialLinks: null,
        openRoles: null,
        shortLocation: null,
        email: null,
      }),
    )
    expect(html).not.toContain('Karan')
    expect(html).not.toContain('Surat, Gujarat')
    expect(html).not.toContain('Available for Frontend roles')
  })

  it('renders Footer fields when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(Footer, {
        siteName: 'Karan',
        leftText: 'Tools: React, Next.js',
        copyrightText: '© 2026 Karan',
        shortLocation: 'Surat, Gujarat',
        openRoles: 'Open to Frontend roles',
      }),
    )
    expect(html).toContain('Tools: React, Next.js')
    expect(html).toContain('© 2026 Karan')
    expect(html).toContain('Surat, Gujarat')
    expect(html).toContain('Open to Frontend roles')
  })
})

describe('multiUrlPicker & logo.svg', () => {
  it('configures multiUrlPicker options correctly', () => {
    const noIcon = multiUrlPicker('mainLinks', 'Main')
    expect(noIcon.type).toBe('array')
    if (noIcon.type === 'array') {
      expect(noIcon.fields.some((f) => 'name' in f && f.name === 'icon')).toBe(false)
    }

    const withIcon = multiUrlPicker('socialLinks', 'Social', { includeIcon: true })
    if (withIcon.type === 'array') {
      expect(withIcon.fields.some((f) => 'name' in f && f.name === 'icon')).toBe(true)
    }

    const withBtn = multiUrlPicker('topHeaderLinks', 'Top', {
      includeButtonStyle: true,
      maxRows: 2,
    })
    if (withBtn.type === 'array') {
      expect(withBtn.maxRows).toBe(2)
      expect(withBtn.fields.some((f) => 'name' in f && f.name === 'buttonStyle')).toBe(true)
    }
  })

  it('has public/logo.svg present', () => {
    expect(existsSync(path.resolve(process.cwd(), 'public/logo.svg'))).toBe(true)
  })

  it('defines xs, 1440, 1560, and 4K breakpoints in globals.css', () => {
    const css = readFileSync(path.resolve(process.cwd(), 'src/app/(frontend)/globals.css'), 'utf8')
    expect(css).toContain('--breakpoint-xs: 22.5rem;')
    expect(css).toContain('--breakpoint-1440: 90rem;')
    expect(css).toContain('--breakpoint-1560: 97.5rem;')
    expect(css).toContain('--breakpoint-5xl: 240rem;')
  })
})

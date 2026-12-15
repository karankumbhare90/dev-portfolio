import { describe, it, expect } from 'vitest'
import { Resume } from '@/globals/Resume'
import SitemapPage, { metadata } from '@/app/(frontend)/sitemap/page'
import xmlSitemap from '@/app/sitemap'

describe('Dynamic Sitemap page & hideFromSitemap', () => {
  it('Resume global includes hideFromSitemap and hideFromXmlSitemap fields', () => {
    const fieldNames = Resume.fields.map((f) => ('name' in f ? f.name : ''))
    expect(fieldNames).toContain('hideFromSitemap')
    expect(fieldNames).toContain('hideFromXmlSitemap')
  })

  it('exports SitemapPage component and metadata', () => {
    expect(typeof SitemapPage).toBe('function')
    expect(metadata.title).toContain('Sitemap')
  })

  it('exports xmlSitemap function for /sitemap.xml', () => {
    expect(typeof xmlSitemap).toBe('function')
  })
})

import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { BlogListing } from '@/blocks/BlogListing'
import { BlogListingBlock } from '@/components/blocks/BlogListingBlock'

describe('BlogListing block & component', () => {
  it('defines BlogListing block with Content and Setting tabs', () => {
    expect(BlogListing.slug).toBe('blogListing')
    const tabsField = BlogListing.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    if (tabsField && tabsField.type === 'tabs') {
      const tabLabels = tabsField.tabs.map((t) => ('label' in t ? t.label : ''))
      expect(tabLabels).toContain('Content')
      expect(tabLabels).toContain('Setting')
    }
  })

  it('renders BlogListingBlock with posts and IntroText', () => {
    const html = renderToStaticMarkup(
      <BlogListingBlock
        subheading="Blog"
        heading="Latest articles."
        description="Notes from production."
        posts={[
          {
            id: 1,
            title: 'Shopify OS 2.0 Migration',
            slug: 'shopify-os-2-0',
            excerpt: 'Structuring reusable Liquid sections.',
            publishedDate: '2026-12-01',
            readTime: '6 min read',
          },
        ]}
      />,
    )
    expect(html).toContain('Latest articles.')
    expect(html).toContain('Shopify OS 2.0 Migration')
    expect(html).toContain('6 min read')
    expect(html).toContain('Read Article')
  })

  it('hides BlogListingBlock when hideComponent is true', () => {
    const html = renderToStaticMarkup(
      <BlogListingBlock heading="Hidden" hideComponent={true} />,
    )
    expect(html).toBe('')
  })
})

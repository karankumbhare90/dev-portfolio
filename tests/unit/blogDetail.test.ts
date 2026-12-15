import { describe, it, expect } from 'vitest'
import { BlogPosts } from '@/collections/BlogPosts'
import { BlogCategories } from '@/collections/BlogCategories'
import { BlogToc } from '@/components/BlogToc'
import BlogDetailPage, { generateMetadata } from '@/app/(frontend)/blog/[slug]/page'

describe('Blog Detail & BlogCategories', () => {
  it('defines BlogCategories collection with name and slug', () => {
    expect(BlogCategories.slug).toBe('blog-categories')
    const fieldNames = BlogCategories.fields.map((f) => ('name' in f ? f.name : ''))
    expect(fieldNames).toContain('name')
    expect(fieldNames).toContain('slug')
  })

  it('defines BlogPosts Content tab with category, techTags, readTime, and content', () => {
    const tabsField = BlogPosts.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    if (tabsField && tabsField.type === 'tabs') {
      const contentTab = tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
      expect(contentTab).toBeDefined()
      const contentFieldNames = (contentTab?.fields || []).map((f) =>
        'name' in f ? f.name : '',
      )
      expect(contentFieldNames).toContain('title')
      expect(contentFieldNames).toContain('slug')
      expect(contentFieldNames).toContain('category')
      expect(contentFieldNames).toContain('techTags')
      expect(contentFieldNames).toContain('readTime')
      expect(contentFieldNames).toContain('content')
    }
  })

  it('exports BlogToc, BlogDetailPage, and generateMetadata', () => {
    expect(typeof BlogToc).toBe('function')
    expect(typeof BlogDetailPage).toBe('function')
    expect(typeof generateMetadata).toBe('function')
  })
})

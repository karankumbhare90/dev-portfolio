import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { ContentTreeNav } from '@/components/admin/ContentTreeNav'
import { BlogLandingPage } from '@/globals/BlogLandingPage'
import { ProjectListingPage } from '@/globals/ProjectListingPage'
import { Projects } from '@/collections/Projects'
import { BlogPosts } from '@/collections/BlogPosts'
import { Pages } from '@/collections/Pages'

vi.mock('next/navigation', () => ({
  usePathname: () => '/admin/globals/home-page',
}))

describe('Admin ContentTreeNav & sortOrder/slug fields', () => {
  it('renders ContentTreeNav with Home, Projects, Blogs, Resume, and Website Configuration', () => {
    const html = renderToStaticMarkup(<ContentTreeNav />)
    expect(html).toContain('Content Tree')
    expect(html).toContain('Home')
    expect(html).toContain('Projects')
    expect(html).toContain('Blogs')
    expect(html).toContain('Resume')
    expect(html).toContain('Website Configuration')
    expect(html).toContain('/admin/collections/pages/create')
    expect(html).toContain('/admin/collections/projects/create')
    expect(html).toContain('/admin/collections/blog-posts/create')
  })

  it('defines slug on BlogLandingPage and ProjectListingPage globals', () => {
    expect(BlogLandingPage.fields.some((f) => 'name' in f && f.name === 'slug')).toBe(true)
    expect(ProjectListingPage.fields.some((f) => 'name' in f && f.name === 'slug')).toBe(true)
  })

  it('defines sortOrder on Projects, BlogPosts, and Pages collections', () => {
    expect(Projects.fields.some((f) => 'name' in f && f.name === 'sortOrder')).toBe(true)
    expect(BlogPosts.fields.some((f) => 'name' in f && f.name === 'sortOrder')).toBe(true)
    expect(Pages.fields.some((f) => 'name' in f && f.name === 'sortOrder')).toBe(true)
  })
})

import { describe, it, expect } from 'vitest'
import { HomePage } from '@/globals/HomePage'
import { Pages } from '@/collections/Pages'
import { BlogPosts } from '@/collections/BlogPosts'
import { Projects } from '@/collections/Projects'
import { ProjectCategories } from '@/collections/ProjectCategories'
import { BlogLandingPage } from '@/globals/BlogLandingPage'
import { ProjectListingPage } from '@/globals/ProjectListingPage'

describe('Page Types', () => {
  it('defines HomePage with Listing Content, Widget, Navigation, Script, and SEO tabs', () => {
    expect(HomePage.slug).toBe('home-page')
    expect(HomePage.admin?.group).toBe('Content')
    const tabsField = HomePage.fields[0]
    expect(tabsField.type).toBe('tabs')
    if (tabsField.type === 'tabs') {
      expect(tabsField.tabs.map((t) => t.label)).toEqual([
        'Listing Content',
        'Widget',
        'Navigation',
        'Script',
        'SEO',
      ])
    }
  })

  it('defines Pages collection with Listing Content, Banner, Widget, Navigation, Script, and SEO tabs', () => {
    expect(Pages.slug).toBe('pages')
    expect(Pages.admin?.group).toBe('Content')
    const tabsField = Pages.fields.find((f) => f.type === 'tabs')
    expect(tabsField?.type).toBe('tabs')
    if (tabsField?.type === 'tabs') {
      expect(tabsField.tabs.map((t) => t.label)).toEqual([
        'Listing Content',
        'Banner',
        'Widget',
        'Navigation',
        'Script',
        'SEO',
      ])
    }
  })

  it('defines BlogLandingPage, BlogPosts, ProjectListingPage, and Projects', () => {
    expect(BlogLandingPage.slug).toBe('blog-landing-page')
    expect(BlogPosts.slug).toBe('blog-posts')
    expect(ProjectListingPage.slug).toBe('project-listing-page')
    expect(Projects.slug).toBe('projects')
    expect(ProjectCategories.slug).toBe('project-categories')
    const tabsField = Projects.fields.find((f) => f.type === 'tabs')
    expect(tabsField?.type).toBe('tabs')
    if (tabsField?.type === 'tabs') {
      expect(tabsField.tabs[0].label).toBe('Project Detail')
    }
  })
})

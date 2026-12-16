import { describe, it, expect } from 'vitest'
import { resolvePickerUrl } from '@/lib/siteData'

describe('resolvePickerUrl', () => {
  it('returns # for null or undefined items', () => {
    expect(resolvePickerUrl(null)).toBe('#')
    expect(resolvePickerUrl(undefined)).toBe('#')
  })

  it('blocks unsafe javascript: URLs', () => {
    expect(
      resolvePickerUrl({
        linkType: 'external',
        link: 'javascript:alert(1)',
      }),
    ).toBe('#')
  })

  it('resolves valid external URLs', () => {
    expect(
      resolvePickerUrl({
        linkType: 'external',
        link: 'https://github.com/karankumbhare90',
      }),
    ).toBe('https://github.com/karankumbhare90')
  })

  it('resolves internal pages, blog-posts, projects, and media', () => {
    expect(
      resolvePickerUrl({
        linkType: 'internal',
        internalLink: { relationTo: 'pages', value: { slug: 'about' } },
      }),
    ).toBe('/about')

    expect(
      resolvePickerUrl({
        linkType: 'internal',
        internalLink: { relationTo: 'blog-posts', value: { slug: 'hello-world' } },
      }),
    ).toBe('/blog/hello-world')

    expect(
      resolvePickerUrl({
        linkType: 'internal',
        internalLink: { relationTo: 'projects', value: { slug: 'karledger' } },
      }),
    ).toBe('/projects/karledger')

    expect(
      resolvePickerUrl({
        linkType: 'internal',
        internalLink: { relationTo: 'media', value: { url: '/api/media/file/cv.pdf' } },
      }),
    ).toBe('/api/media/file/cv.pdf')
  })
})

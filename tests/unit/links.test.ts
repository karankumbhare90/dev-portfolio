import { describe, it, expect } from 'vitest'
import { resolvePickerUrl } from '@/lib/links'

describe('resolvePickerUrl', () => {
  it('resolves global built-in pages', () => {
    expect(resolvePickerUrl({ linkType: 'global', globalPage: '/' })).toBe('/')
    expect(resolvePickerUrl({ linkType: 'global', globalPage: '/blog' })).toBe('/blog')
    expect(resolvePickerUrl({ linkType: 'global', globalPage: '/projects' })).toBe('/projects')
    expect(resolvePickerUrl({ linkType: 'global', globalPage: '/resume' })).toBe('/resume')
    expect(resolvePickerUrl({ linkType: 'global', globalPage: '/sitemap' })).toBe('/sitemap')
  })

  it('rejects unsafe globalPage values', () => {
    expect(resolvePickerUrl({ linkType: 'global', globalPage: 'javascript:alert(1)' })).toBe('#')
  })
})

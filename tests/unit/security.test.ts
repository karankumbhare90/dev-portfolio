import { describe, it, expect } from 'vitest'
import { escapeHtml, isSafeUrl, sanitizeText } from '@/lib/security'

describe('security utilities', () => {
  it('escapes HTML characters to prevent XSS', () => {
    expect(escapeHtml('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;',
    )
  })

  it('sanitizes control characters and enforces maxLength', () => {
    expect(sanitizeText('  hello\u0000world  ', 5)).toBe('hello')
  })

  it('allows safe URLs and blocks javascript:/data: XSS vectors', () => {
    expect(isSafeUrl('https://github.com/karankumbhare90')).toBe(true)
    expect(isSafeUrl('/projects')).toBe(true)
    expect(isSafeUrl('mailto:karankumbhare90@gmail.com')).toBe(true)
    expect(isSafeUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false)
    expect(isSafeUrl('//evil.com')).toBe(false)
  })
})

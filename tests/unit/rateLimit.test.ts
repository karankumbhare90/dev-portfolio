import { describe, it, expect, beforeEach } from 'vitest'
import { globalRateLimiter, getClientIp } from '@/lib/rateLimit'

describe('globalRateLimiter', () => {
  beforeEach(() => {
    globalRateLimiter.clear()
  })

  it('allows requests within the limit and blocks once exceeded', () => {
    const config = { limit: 3, windowMs: 60_000 }
    expect(globalRateLimiter.check('ip:1', config).allowed).toBe(true)
    expect(globalRateLimiter.check('ip:1', config).allowed).toBe(true)
    expect(globalRateLimiter.check('ip:1', config).allowed).toBe(true)

    const blocked = globalRateLimiter.check('ip:1', config)
    expect(blocked.allowed).toBe(false)
    expect(blocked.remaining).toBe(0)
  })

  it('isolates buckets per key', () => {
    const config = { limit: 1, windowMs: 60_000 }
    expect(globalRateLimiter.check('ip:a', config).allowed).toBe(true)
    expect(globalRateLimiter.check('ip:a', config).allowed).toBe(false)
    expect(globalRateLimiter.check('ip:b', config).allowed).toBe(true)
  })

  it('extracts client IP from x-forwarded-for or x-real-ip', () => {
    const h1 = new Headers({ 'x-forwarded-for': '203.0.113.10, 10.0.0.1' })
    expect(getClientIp(h1)).toBe('203.0.113.10')

    const h2 = new Headers({ 'x-real-ip': '198.51.100.5' })
    expect(getClientIp(h2)).toBe('198.51.100.5')
  })
})

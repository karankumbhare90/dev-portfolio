import { describe, it, expect, beforeEach } from 'vitest'
import { NextRequest } from 'next/server'
import { middleware } from '@/middleware'
import { globalRateLimiter } from '@/lib/rateLimit'

describe('global middleware rate limiting', () => {
  beforeEach(() => {
    globalRateLimiter.clear()
  })

  it('adds rate limit headers on normal page requests', () => {
    const req = new NextRequest('http://localhost:3000/', {
      headers: { 'x-forwarded-for': '203.0.113.50' },
    })
    const res = middleware(req)
    expect(res.status).toBe(200)
    expect(res.headers.get('X-RateLimit-Limit')).toBe('180')
    expect(res.headers.get('X-RateLimit-Remaining')).toBe('179')
  })

  it('returns 429 when /api/* exceeds 60 requests per minute', () => {
    for (let i = 0; i < 60; i++) {
      const req = new NextRequest('http://localhost:3000/api/health', {
        headers: { 'x-forwarded-for': '203.0.113.99' },
      })
      expect(middleware(req).status).toBe(200)
    }

    const blockedReq = new NextRequest('http://localhost:3000/api/health', {
      headers: { 'x-forwarded-for': '203.0.113.99' },
    })
    const blockedRes = middleware(blockedReq)
    expect(blockedRes.status).toBe(429)
    expect(blockedRes.headers.get('Retry-After')).toBeTruthy()
  })
})

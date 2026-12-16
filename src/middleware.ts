import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getClientIp, globalRateLimiter } from '@/lib/rateLimit'

const API_LIMIT = { limit: 60, windowMs: 60_000 }
const PAGE_LIMIT = { limit: 180, windowMs: 60_000 }

export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV === 'development') {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl
  const ip = getClientIp(request.headers)
  const isApiOrAdmin = pathname.startsWith('/api') || pathname.startsWith('/admin')
  const config = isApiOrAdmin ? API_LIMIT : PAGE_LIMIT
  const bucketKey = `${isApiOrAdmin ? 'api' : 'page'}:${ip}`

  const result = globalRateLimiter.check(bucketKey, config)

  if (!result.allowed) {
    const retryAfter = Math.max(1, Math.ceil((result.resetAt - Date.now()) / 1000))
    return new NextResponse(
      JSON.stringify({ error: 'Too many requests. Please try again later.' }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': String(result.limit),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Math.ceil(result.resetAt / 1000)),
        },
      },
    )
  }

  const response = NextResponse.next()
  response.headers.set('X-RateLimit-Limit', String(result.limit))
  response.headers.set('X-RateLimit-Remaining', String(result.remaining))
  response.headers.set('X-RateLimit-Reset', String(Math.ceil(result.resetAt / 1000)))
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}

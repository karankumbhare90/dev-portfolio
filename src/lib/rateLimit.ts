export interface RateLimitConfig {
  /** Maximum requests allowed within the window */
  limit: number
  /** Window duration in milliseconds */
  windowMs: number
}

export interface RateLimitResult {
  allowed: boolean
  limit: number
  remaining: number
  resetAt: number
}

interface BucketEntry {
  count: number
  resetAt: number
}

/**
 * In-memory sliding-window rate limiter.
 * Encapsulated behind a clean interface so it can be swapped for Redis/Upstash
 * in multi-instance deployments without changing callers.
 */
class InMemoryRateLimiter {
  private store = new Map<string, BucketEntry>()
  private readonly maxEntries = 10_000

  check(key: string, config: RateLimitConfig): RateLimitResult {
    const now = Date.now()
    const existing = this.store.get(key)

    if (!existing || now >= existing.resetAt) {
      if (this.store.size >= this.maxEntries) {
        this.prune(now)
      }
      const resetAt = now + config.windowMs
      this.store.set(key, { count: 1, resetAt })
      return {
        allowed: true,
        limit: config.limit,
        remaining: Math.max(0, config.limit - 1),
        resetAt,
      }
    }

    existing.count += 1
    const allowed = existing.count <= config.limit
    return {
      allowed,
      limit: config.limit,
      remaining: Math.max(0, config.limit - existing.count),
      resetAt: existing.resetAt,
    }
  }

  private prune(now: number): void {
    for (const [k, v] of this.store.entries()) {
      if (now >= v.resetAt) {
        this.store.delete(k)
      }
    }
    if (this.store.size >= this.maxEntries) {
      const firstKey = this.store.keys().next().value
      if (firstKey !== undefined) {
        this.store.delete(firstKey)
      }
    }
  }

  clear(): void {
    this.store.clear()
  }
}

export const globalRateLimiter = new InMemoryRateLimiter()

export function getClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return headers.get('x-real-ip')?.trim() || '127.0.0.1'
}

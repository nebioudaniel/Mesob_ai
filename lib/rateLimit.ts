/*
  Per-IP fixed-window rate limiter, in memory. Good enough for a self-hosted
  Node server; a hosted deployment should rate-limit at the edge/proxy instead.
*/
interface Window {
  count: number
  reset: number
}

const windows = new Map<string, Window>()

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  reset: number
}

export function rateLimit(
  ip: string,
  { limit = 15, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {}
): RateLimitResult {
  const now = Date.now()
  let window = windows.get(ip)

  if (!window || now >= window.reset) {
    window = { count: 0, reset: now + windowMs }
    windows.set(ip, window)
  }

  window.count += 1

  return {
    allowed: window.count <= limit,
    remaining: Math.max(0, limit - window.count),
    reset: window.reset,
  }
}

/* Test-only: clear all windows. */
export function resetRateLimiter() {
  windows.clear()
}

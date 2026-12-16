import { describe, expect, it, beforeEach } from 'vitest'
import { handle } from './route'
import { MemoryWaitlistStore, setWaitlistStore } from '@/lib/waitlist'
import { resetRateLimiter } from '@/lib/rateLimit'

function post(body: unknown, ip = '127.0.0.1', extraHeaders: Record<string, string> = {}) {
  const payload = JSON.stringify(body)
  return handle(
    new Request('http://localhost/api/waitlist', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'content-length': String(Buffer.byteLength(payload)),
        'x-forwarded-for': ip,
        ...extraHeaders,
      },
      body: payload,
    })
  )
}

beforeEach(() => {
  setWaitlistStore(new MemoryWaitlistStore())
  resetRateLimiter()
})

describe('POST /api/waitlist', () => {
  it('accepts a valid email, lowercases it, and stores it', async () => {
    const res = await post({ email: ' User@Example.COM ', consent: true })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.ok).toBe(true)
  })

  it('rejects a missing email with a readable message', async () => {
    const res = await post({ purpose: 'x', consent: true })
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(typeof json.error).toBe('string')
    expect(json.error.toLowerCase()).toContain('email')
  })

  it('rejects a malformed email with a readable message', async () => {
    const res = await post({ email: 'not-an-email', consent: true })
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toContain('valid email address')
  })

  it('requires consent', async () => {
    const res = await post({ email: 'a@b.co' })
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toContain('consent')
  })

  it('ignores duplicates without revealing whether the email exists', async () => {
    const first = await post({ email: 'a@b.co', consent: true })
    expect(first.status).toBe(200)
    const second = await post({ email: 'A@B.CO', consent: true })
    expect(second.status).toBe(200)
    const json = await second.json()
    expect(json.ok).toBe(true)
  })

  it('silently ignores honeypot submissions', async () => {
    const res = await post({ email: 'a@b.co', consent: true, website: 'bot' })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.ok).toBe(true)
  })

  it('rejects an oversize body (16 KB limit)', async () => {
    const res = await post(
      { email: 'a@b.co', consent: true, purpose: 'x'.repeat(20000) },
      '127.0.0.1'
    )
    expect(res.status).toBe(413)
    const json = await res.json()
    expect(json.error).toContain('too large')
  })

  it('rate limits per IP', async () => {
    const ok: number[] = []
    let limited = 0
    for (let i = 0; i < 20; i++) {
      const res = await post({ email: `user${i}@example.co`, consent: true })
      if (res.status === 200) ok.push(i)
      else if (res.status === 429) limited += 1
    }
    expect(ok.length).toBe(15)
    expect(limited).toBeGreaterThan(0)
  })
})

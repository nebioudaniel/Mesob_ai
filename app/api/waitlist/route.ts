import { NextResponse } from 'next/server'
import { waitlistStore } from '@/lib/waitlist'
import { rateLimit } from '@/lib/rateLimit'

export const runtime = 'nodejs'

const MAX_BODY_BYTES = 16 * 1024
const HONEYPOT_FIELD = 'website'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function json(body: unknown, status: number) {
  return NextResponse.json(body, { status })
}

async function readBody(req: Request): Promise<string> {
  return req.text()
}

export async function handle(req: Request): Promise<Response> {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'

  /* Per-IP rate limit. */
  if (!rateLimit(ip).allowed) {
    return json(
      { error: 'Too many requests. Please wait a moment and try again.' },
      429
    )
  }

  /* 16 KB body limit. */
  const contentLength = req.headers.get('content-length')
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return json({ error: 'Request body is too large.' }, 413)
  }

  const body = await readBody(req)
  if (body.length > MAX_BODY_BYTES) {
    return json({ error: 'Request body is too large.' }, 413)
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(body)
  } catch {
    return json({ error: 'Invalid request body.' }, 400)
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return json({ error: 'Invalid request body.' }, 400)
  }

  const record = parsed as Record<string, unknown>

  /* Honeypot: filled in by bots, always empty for humans. Silently ignore. */
  const honeypot = String(record[HONEYPOT_FIELD] ?? '')
  if (honeypot.trim()) {
    return json({ ok: true, message: 'Thanks — you are on the waitlist.' })
  }

  const email = String(record.email ?? '').trim().toLowerCase()
  if (!email) {
    return json({ error: 'Email is required.' }, 400)
  }
  if (!EMAIL_RE.test(email)) {
    return json({ error: 'Please enter a valid email address.' }, 400)
  }

  const consent = record.consent === true || record.consent === 'true'
  if (!consent) {
    return json(
      { error: 'You must consent to be contacted about Mesob AI.' },
      400
    )
  }

  const purpose = String(record.purpose ?? '').trim().slice(0, 500)

  await waitlistStore.add({ email, purpose, createdAt: new Date().toISOString() })

  /*
   * New signups and duplicates get the identical response: never reveal
   * whether an email address already exists.
   */
  return json({ ok: true, message: 'Thanks — you are on the waitlist.' }, 200)
}

export const POST = handle

# Task-004: Waitlist API, store interface, rate limiter, export script

## 1. Task overview

- **Task name and ID:** Waitlist API — task-004
- **Problem being solved:** The landing page needed a backend endpoint to
  capture waitlist signups safely: validation, duplicate handling, honeypot,
  rate limiting, body limit, and pluggable storage.
- **Goal:** `POST /api/waitlist` with full validation, a small storage
  interface, a local CSV export script, and no leakage of whether an email
  exists.
- **Why this task is necessary:** The waitlist form has nowhere to submit
  without it; it is the conversion mechanism of the page.
- **Previous task or dependency:** task-003 (landing page includes the form).

## 2. Architecture and workflow

```
mermaid
flowchart TD
    A[Browser POST /api/waitlist] --> B[app/api/waitlist/route.ts]
    B --> C[rateLimit per IP]
    C --> D[16 KB body limit]
    D --> E[Honeypot check]
    E --> F[Validate email + consent]
    F --> G[WaitlistStore.add]
    G --> H[200 identical response for new + duplicate]
    I[lib/waitlist.ts] -. WaitlistStore interface .- G
    J[scripts/export-waitlist.js] -. reads data/waitlist.json .- I
```

## 3. Files changed

| File | Responsibility | Why it exists | What changed |
|------|----------------|---------------|--------------|
| `app/api/waitlist/route.ts` | API route handler | Validates and stores waitlist signups | Created |
| `lib/waitlist.ts` | Waitlist store interface + file implementation | Pluggable storage; dev writes to `data/waitlist.json` | Created |
| `lib/rateLimit.ts` | Per-IP fixed-window rate limiter | Abuse protection | Created |
| `scripts/export-waitlist.js` | Local CSV export | Print emails as CSV (admin only, local) | Created |
| `app/api/waitlist/route.test.ts` | Vitest tests | Validates handler behavior | Created |

## 4. Functions and methods explained

- `handle(req)` (`app/api/waitlist/route.ts`): the route handler.
  1. Reads `x-forwarded-for` for the IP (falls back to `"unknown"`).
  2. Calls `rateLimit(ip)`; returns 429 when over the limit.
  3. Enforces a 16 KB body limit via `content-length` header and the actual
     body length → 413.
  4. Parses JSON body → 400 on invalid.
  5. Honeypot field (`website`): if non-empty, returns a success response
     silently (bot ignored, no tell).
  6. Trims + lowercases the email; validates with `EMAIL_RE` → 400 on bad.
  7. Requires `consent === true` → 400 otherwise.
  8. Calls `waitlistStore.add({ email, purpose, createdAt })`.
  9. Returns `{"ok": true, "message": "Thanks — you are on the waitlist."}`
     with status 200 for **both** new signups and duplicates, so the API never
     reveals whether an email exists.
- `json(body, status = 200)`: small helper returning `NextResponse.json`.
- `FileWaitlistStore` (`lib/waitlist.ts`): implements `WaitlistStore`.
  - `add()`: reads `data/waitlist.json`, lowercases/trim emails, checks for
    existing email (duplicate → `{ added: false, duplicate: true }`), appends
    otherwise, writes back under a promise-based lock so concurrent calls
    serialize.
  - `listEmails()`: returns sorted emails.
- `MemoryWaitlistStore` (`lib/waitlist.ts`): in-memory implementation used by
  tests so `data/` is never touched.
- `waitlistStore` / `setWaitlistStore()`: mutable binding; production uses the
  file store, tests swap in the memory store.
- `rateLimit(ip, { limit, windowMs })` (`lib/rateLimit.ts`): fixed-window
  counter per IP in a `Map`; returns `{ allowed, remaining, reset }`.
- `resetRateLimiter()`: test-only clearing of the windows map.
- `export-waitlist.js`: reads `data/waitlist.json`, prints `email,purpose,createdAt`
  CSV to stdout (header only if no data).

## 5. Algorithms and logic

- Duplicate detection: `entries.some(e => e.email.toLowerCase() === email)` —
  linear scan, O(n) where n = number of signups. Fine for a waitlist; a real
  DB would use a unique index.
- Fixed-window rate limiting: one counter per IP resetting after `windowMs`;
  O(1) per check via `Map` get/set.
- Trimming + lowercasing: normalizes email so `User@Example.COM` and
  `user@example.com` are treated as the same address.

## 6. Engineering decisions

| Decision | Why we chose it | Alternative | Trade-off |
|----------|-----------------|-------------|-----------|
| `WaitlistStore` interface | Storage can be swapped (file → Postgres → email service) without touching the handler | Hardcode file I/O in route | Small abstraction for a simple feature, but needed for deploy flexibility |
| File store in dev | Simple, no external service required | SQLite | File won't work on serverless (Vercel) — documented |
| Identical 200 for new + duplicate | Prevents email enumeration | Different status for duplicates | Slightly less info to a legitimate re-submitter, but safer |
| Honeypot field | Catches naive bots without CAPTCHA friction | reCAPTCHA | Privacy-friendly (no third-party scripts) |
| Per-IP in-memory rate limit | Simple, no Redis needed | Redis/edge rate limit | Resets on server restart; fine for a self-hosted Node server |
| No public list route | Honesty/privacy: never expose emails | Admin dashboard | Out of scope; `export-waitlist` covers local admin needs |

## 7. Go concepts and patterns learned

Not applicable — TypeScript/Next.js task.

## 8. Testing explained

Tests: `app/api/waitlist/route.test.ts` — 8 tests, all passing (`npm test`):

1. valid email → 200, `ok: true`, email lowercased/stored
2. missing email → 400 readable message
3. malformed email → 400 "valid email address"
4. missing consent → 400 "consent"
5. duplicate (`A@B.CO` after `a@b.co`) → 200, no enumeration
6. honeypot filled → 200 (silently ignored)
7. oversize body (20 KB purpose) → 413 "too large"
8. rate limit per IP → 15 accepted, rest 429

The `MemoryWaitlistStore` is swapped in via `setWaitlistStore()` in
`beforeEach`, and `resetRateLimiter()` clears windows — so `data/` is never
touched by tests.

Commands executed: `npm test` → 8 passed.

## 9. Execution walkthrough

Example: `POST /api/waitlist` body `{"email": " User@Example.COM ", "consent": true}`.
1. IP extracted → rate limit OK (1st hit).
2. Body 16 KB check passes.
3. JSON parses. Honeypot `website` absent → empty → continue.
4. Email trimmed + lowercased → `user@example.com`; regex passes; consent true.
5. `waitlistStore.add({ email: 'user@example.com', ... })` → not a duplicate
   → appended to `data/waitlist.json`.
6. Responds `200 {"ok": true, "message": "Thanks — you are on the waitlist."}`.

Duplicate example: same email again → store sees existing email → returns
`{ added: false, duplicate: true }` → handler still responds `200` with the
identical success message.

## 10. Important lessons

- Never log emails; the handler logs nothing.
- The success/error responses are identical for new vs. duplicate to prevent
  email enumeration.
- A file store is fine for local dev but must be swapped for serverless
  hosting; the interface makes that a one-file change.

## 11. Questions to test my understanding

1. What happens when the honeypot field is filled?
2. Why do new signups and duplicates get the same HTTP response?
3. Which store do the vitest tests use, and why?

## 12. Future considerations

- Necessary now: ask the user where they will host and choose a real database
  before deploying.
- Potential improvements later: implement `WaitlistStore` against Postgres or
  an email service; add a hashed-unsubscribe link.
- Unnecessary complexity at this stage: Redis rate limiting, email
  confirmation double-opt-in, admin dashboard UI.

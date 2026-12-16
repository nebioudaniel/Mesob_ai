# Mesob AI

A landing page and waitlist for **Mesob AI** — a private AI that runs on the
computers you already own, with no cloud and no subscription. Pooling several
PCs so they can run one model together is the goal.

A *mesob* is the traditional Ethiopian woven table people eat around together.
The idea is a quiet visual one: a shared table, shared resources. It is not
decoration overload.

**Early access, in development.** No invented speeds, user counts, or
testimonials. Nothing here overstates what the software does.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Vitest for tests
- No animation library: split-flap, SVG diagram, cursor spotlight and scroll
  reveals are plain CSS/SVG. GSAP was considered but not used, so there is no
  license concern.

## Brand

- **Colors:** black & green (#22c55e accent), defined as CSS variables in one
  place: `app/globals.css` (`:root` for dark mode, `.light` for white mode).
- **Dark / white mode:** toggle in the header; choice is saved in
  `localStorage` and persists across reloads. Falls back to system preference.
- **Logo:** `public/brand/logo.png` is the real brand mark you provided.
- **Favicon:** `public/favicon.svg` is a placeholder "M" mark. Replace it when
  you have the real mark.

## Design direction

Premium editorial aesthetic for an AI research & engineering organization:
oversized hero typography, minimal navigation, subtle technical grid
background, thin borders, generous whitespace, monospace section labels and
numbering, smooth transitions. No excessive gradients, glowing effects, or
decorative animations.

## How to run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # production server
npm run lint
npm test           # vitest
npm run export-waitlist   # print waitlist emails as CSV (local only)
```

## How to change colors

Open `app/globals.css` and edit the `:root` CSS variables. There is one
accent color (`--accent`, violet by default); everything else is dark.
Tailwind derives `border`, `ring`, `accent`, etc. from these variables via
`tailwind.config.js`.

## Where the logo goes

Real mark: `public/brand/logo.svg`. Until you add it, `components/logo.tsx`
renders a text wordmark clearly marked as a placeholder.

## Waitlist

- `POST /api/waitlist` validates, trims and lowercases the email, rejects bad
  input with a readable message, ignores duplicates without revealing whether
  an email exists, uses a honeypot field, enforces a per-IP rate limit and a
  16 KB body limit.
- Storage is behind the `WaitlistStore` interface (`lib/waitlist.ts`).
  **Development writes to `data/waitlist.json` (gitignored).** A file does not
  work on serverless hosts such as Vercel.
- No public route exposes the list. `npm run export-waitlist` prints the emails
  as CSV locally. No emails are logged. No analytics, no tracking cookies.
- `data/` is gitignored and must never be committed.

### Where to store emails (you decide)

A file does not work on serverless hosts. Before choosing a real database,
decide where you will host and how emails will be stored. Documented options
(do not pick for you):

1. **Self-hosted / VPS / Railway / Render** (long-running Node server): keep
   the file store, or swap `lib/waitlist.ts` for Postgres/SQLite via the same
   `WaitlistStore` interface.
2. **Serverless (Vercel, Netlify Functions, AWS Lambda)**: the file store will
   not work. Implement `WaitlistStore` against Postgres (e.g. Neon,
   Supabase), a managed KV store, or an email service (e.g. Mailchimp,
   ConvertKit, Resend) that owns the list.

## Deploy options (choose one)

1. **Vercel:** `git push` to connect the repo; use a serverless-compatible
   `WaitlistStore` (file store will not work). Set any database env vars in
   Vercel.
2. **Railway / Render / a VPS:** `npm run build && npm run start`; the file
   store works here. Persist the `data/` volume.

Do not commit `.env`, secrets, `node_modules`, `.next`, or the `data/`
waitlist folder.

## Honesty

Copy is honest: no invented numbers, speeds, user counts, testimonials, logos,
awards or "trusted by". Pooling adds RAM capacity, not speed. Features listed
under "Works today (tested)" are the only claimed working features.

## Task documentation

Implementation decisions are documented under
`docs/with-tasks-explained/` (one document per task, 12 sections each):

| Task | Name |
|------|------|
| task-001 | Project setup: Next.js, TypeScript, Tailwind, Vitest |
| task-002 | Design system, layout, header and placeholder logo |
| task-003 | Landing page sections |
| task-004 | Waitlist API, store interface, rate limiter, export script |
| task-005 | Testing, build, lint and live verification |

See `docs/with-tasks-explained/README.md` for links and the full index.

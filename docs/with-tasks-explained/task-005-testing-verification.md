# Task-005: Testing, build, lint and live verification

## 1. Task overview

- **Task name and ID:** Testing, build, lint and live verification — task-005
- **Problem being solved:** The finished site and API needed to be verified
  end-to-end: `npm install && npm run build && npm run lint && npm test`, live
  `curl` checks of `/api/waitlist`, and confirmation that nothing secret is
  tracked.
- **Goal:** Confirm build, lint, and tests all pass; the API responds
  correctly to valid, bad, duplicate and oversize requests; no secrets or real
  emails are committed.
- **Why this task is necessary:** Quality gate before pushing to GitHub; the
  rules require real command output for every check.
- **Previous task or dependency:** task-004 (waitlist API + tests).

## 2. Architecture and workflow

No new application code; this task exercises the existing build/test/lint
pipeline and a live dev server.

```
mermaid
flowchart TD
    A[npm install] --> B[npm run build]
    B --> C[npm run lint]
    C --> D[npm test]
    D --> E[npm run dev (server)]
    E --> F[curl /api/waitlist x 4]
    F --> G[git ls-files + secret grep]
    G --> H[git push]
```

## 3. Files changed

| File | Responsibility | Why it exists | What changed |
|------|----------------|---------------|--------------|
| `app/api/waitlist/route.test.ts` | Waitlist handler tests | Proves the API behaves correctly | Already created in task-004 |
| `vitest.config.ts` | Vitest config | Added `@/` alias so tests import `@/lib/waitlist` | Extended in task-004 fix |
| `README.md` | Project docs | Run, brand, deploy, honesty info | Created in this task's prep |

## 4. Functions and methods explained

No new functions. This task runs existing commands.

## 5. Algorithms and logic

None — verification only.

## 6. Engineering decisions

| Decision | Why we chose it | Alternative | Trade-off |
|----------|-----------------|-------------|-----------|
| `npm run build && npm run lint && npm test` as the quality gate | Matches the required `VERIFY` command exactly | Separate CI pipeline | Manual for now; CI can be added later |
| Kill the dev server after verification | The rules say kill every process started | Leave it running | Avoids leaving ports occupied |

## 7. Go concepts and patterns learned

Not applicable — TypeScript/Next.js task.

## 8. Testing explained

**Unit tests (vitest):** `app/api/waitlist/route.test.ts` — 8 tests, all
passing. See task-004 for the cases and results.

```
Test Files  1 passed (1)
Tests       8 passed (8)
```

**Live API verification (`curl` against `http://localhost:3000`):**

| # | Case | Request | Response | Status |
|---|------|---------|----------|--------|
| 1 | Valid email | `{"email":" User@Example.COM ","consent":true}` | `{"ok":true,"message":"Thanks — you are on the waitlist."}` | 200 |
| 2 | Bad email | `{"email":"not-an-email","consent":true}` | `{"error":"Please enter a valid email address."}` | 400 |
| 3 | Duplicate | `{"email":"A@B.CO","consent":true}` (after `a@b.co`) | `{"ok":true,"message":"Thanks — you are on the waitlist."}` | 200 |
| 4 | Missing consent | `{"email":"x@y.co"}` | `{"error":"You must consent to be contacted about Mesob AI."}` | 400 |
| 5 | Honeypot | `{"email":"honeypot@test.co","consent":true,"website":"spam"}` | `{"ok":true,...}` | 200 |
| 6 | Oversize body | 20 KB `purpose` | `{"error":"Request body is too large."}` | 413 |

**Build output (summary):** home page route `6.28 kB`, First Load JS
`109 kB` — light and fast; no heavy images; system fonts only.

**Pre-push secret check:** `git ls-files` tracked 33 files. Grep for
`password|secret|token` returned only benign matches
(`js-tokens` package name, copy about a "pool join token"). Grep for `@`
returned only `@/` import paths, `@tailwind` directives, and test placeholder
emails (`you@example.com`, `a@b.co`). No `.env`, no `node_modules`, no
`.next`, no `data/` folder, no real email addresses tracked.

## 9. Execution walkthrough

1. `npm install` — 401 packages added.
2. `npm run build` — compiled successfully (after fixing `tailwind.config.js`
   and several TS type errors during task-004/005).
3. `npm run lint` — no ESLint warnings or errors.
4. `npm test` — 8/8 tests passed.
5. `npm run dev` — server ready at `http://localhost:3000` in ~2s.
6. `curl` six cases against `/api/waitlist` — all returned the expected status
   and body (table above).
7. `pkill -f "next dev"` — server stopped.
8. `git ls-files` + secret grep — clean; no secrets or real emails tracked.

## 10. Important lessons

- Run the full `build → lint → test` sequence before pushing; it caught
  multiple TS type errors (route handler signature, `rows={3}`, `useRef`
  generics, `clearInterval` typing).
- Always kill the dev server after verification so no process is left running.
- Verify secrets before the *first* push, not after.

## 11. Questions to test my understanding

1. What is the home page's First Load JS size?
2. What status does the API return for a duplicate signup, and why?
3. What must be checked before the first push?

## 12. Future considerations

- Necessary now: push to GitHub; the user must decide hosting, email storage,
  and domain.
- Potential improvements later: add GitHub Actions CI running build/lint/test;
  add Playwright visual checks at 375/768/1280 px.
- Unnecessary complexity at this stage: deploying anything (the rules say do
  not deploy).

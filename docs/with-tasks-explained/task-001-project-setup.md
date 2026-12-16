# Task-001: Project setup

## 1. Task overview

- **Task name and ID:** Project setup — task-001
- **Problem being solved:** The repo `~/Desktop/Mesob_ai` needed a Next.js
  (App Router) + TypeScript + Tailwind foundation with a test runner before any
  UI or API code could be added.
- **Goal:** A compilable, lintable, testable Next.js project at the repo root,
  with git initialized and the GitHub remote configured.
- **Why this task is necessary:** It is the foundation every later task builds
  on (components, API routes, tests, deploy).
- **Previous task or dependency:** None — first task.

## 2. Architecture and workflow

The project is a standard Next.js 15 App Router app. Configuration lives at the
repo root; page/component source lives under `app/` and `components/`.

```
mermaid
flowchart TD
    A[package.json / tsconfig.json / tailwind.config.js] --> B[next.config.ts]
    B --> C[app/layout.tsx + app/globals.css]
    C --> D[app/page.tsx]
    C --> E[app/api/waitlist/route.ts]
    F[vitest.config.ts] --> G[route.test.ts]
```

## 3. Files changed

| File | Responsibility | Why it exists | What changed |
|------|----------------|---------------|--------------|
| `package.json` | Scripts and dependencies | Declares Next.js, React, Tailwind, Vitest, lint tooling | Created |
| `tsconfig.json` | TypeScript config | Type safety for the app | Created |
| `tailwind.config.js` | Tailwind design tokens | Dark mode, CSS-variable color map, animations | Created (renamed from .ts) |
| `postcss.config.mjs` | PostCSS plugins | Runs Tailwind + Autoprefixer | Created |
| `next.config.ts` | Next.js config | Disables `powered-by-header`, enables compression | Created |
| `.eslintrc.json` | ESLint config | Extends `next/core-web-vitals` | Created |
| `vitest.config.ts` | Vitest config | Node environment, `@/` alias, test includes | Created |
| `.gitignore` | Git ignore | Keeps secrets, `node_modules`, `.next`, `data/` out | Created |
| `next-env.d.ts` | Next.js types | Declares Next.js module types | Created |

## 4. Functions and methods explained

No application functions were introduced in this task — only configuration.

## 5. Algorithms and logic

Straightforward procedural configuration; no algorithms.

## 6. Engineering decisions

| Decision | Why we chose it | Alternative | Trade-off |
|----------|-----------------|-------------|-----------|
| Next.js App Router | Required by the stack; server + client components in one framework | Pages Router | Slightly newer mental model |
| Tailwind CSS v3 (`tailwind.config.js`, not `.ts`) | Fast utility styling; v3 loads configs reliably | Tailwind v4 | v4 config loading had issues in this toolchain |
| Vitest | Fast, Vite-compatible test runner for the API handler | Jest | Jest is heavier; Vitest fits the ESM/TS setup |
| `tailwind.config.js` instead of `.ts` | Tailwind's config loader failed on the `.ts` file under this toolchain (sucrase parse error on unquoted hyphenated keys + TS config loading) | `.ts` | Loses type annotations, gains reliable loading |

## 7. Go concepts and patterns learned

Not applicable — this is a TypeScript/Next.js task, not Go.

## 8. Testing explained

No tests in this task. Configuration validated by `npm run build`, `npm run lint`, and later `npm test`.

Commands executed and results:

- `npm install` → 401 packages added.
- `npm run build` → failed initially (CSS/tailwind config issue), then passed after fixing `tailwind.config.js`.
- `npm run lint` → no errors or warnings.
- `npm test` → 0 tests at this stage.

## 9. Execution walkthrough

Running `npm run build` compiles `app/` and `components/` with SWC, processes
`app/globals.css` through Tailwind/PostCSS, type-checks, and lints. On the
first attempt it failed because `tailwind.config.ts` used unquoted hyphenated
object keys (`pulse-soft:`) and TypeScript config loading; switching to a
plain `tailwind.config.js` with quoted keys fixed it.

## 10. Important lessons

- Tailwind config files loaded from disk are parsed by the toolchain; unquoted
  hyphenated keys are invalid JavaScript and must be quoted (`'pulse-soft':`).
- `.ts` Tailwind configs can fail to load depending on the installed toolchain;
  `.js` is the safer default unless TS loading is verified.

## 11. Questions to test my understanding

1. Why was `tailwind.config.ts` renamed to `tailwind.config.js`?
2. Where do the design-system color variables live?
3. Which directories are gitignored and why?

## 12. Future considerations

- Necessary now: none.
- Potential improvements later: add `bundle-analyzer`, switch to Tailwind v4
  once stable, add package manager lockfile consistency.
- Unnecessary complexity at this stage: a custom webpack config, monorepo
  tooling.

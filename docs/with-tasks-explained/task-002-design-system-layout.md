# Task-002: Design system, layout, header and placeholder logo

## 1. Task overview

- **Task name and ID:** Design system, layout, header and placeholder logo — task-002
- **Problem being solved:** The site needed a dark design system (CSS variables
  in one place), a shared layout, a header, and a logo — with no real logo
  file available yet.
- **Goal:** A dark-mode-first visual system plus header/footer shell that all
  sections mount into.
- **Why this task is necessary:** Every section (hero, problem, steps, …)
  depends on the layout, colors, and reusable components (button, input, card).
- **Previous task or dependency:** task-001 (project setup).

## 2. Architecture and workflow

```
mermaid
flowchart TD
    A[app/globals.css] --> B[CSS variables :root]
    B --> C[app/layout.tsx]
    C --> D[app/header.tsx]
    C --> E[app/page.tsx]
    F[components/logo.tsx] --> D
    G[components/footer.tsx] --> E
```

## 3. Files changed

| File | Responsibility | Why it exists | What changed |
|------|----------------|---------------|--------------|
| `app/globals.css` | Design system CSS | All colors as CSS variables in one place; dark palette + one accent; animations keyframes; reduced-motion handling; grain background | Created |
| `app/layout.tsx` | Root layout | HTML shell, metadata, favicon link, font | Created |
| `app/header.tsx` | Site header | Sticky nav, links, mobile/hidden waitlist CTA | Created |
| `components/logo.tsx` | Logo wordmark | SVG mark + "Mesob" text | Created (placeholder) |
| `components/footer.tsx` | Site footer | Links, honesty note, placeholder disclaimer | Created |

## 4. Functions and methods explained

- `Logo()` (`components/logo.tsx`): returns an inline SVG (three ascending
  strokes evoking a shared table, not an imitated logo) plus the text "Mesob".
  Explicitly documented as a placeholder because `public/brand/logo.svg` is
  missing. No logo was invented or imitated.
- `Header()` (`app/header.tsx`): renders a sticky header with the logo, nav
  links (How it works, Waitlist, Privacy), and a waitlist CTA hidden on small
  screens.
- `Footer()` (`components/footer.tsx`): renders footer links and the honesty
  / placeholder disclaimer.

## 5. Algorithms and logic

Straightforward JSX rendering; no algorithms.

## 6. Engineering decisions

| Decision | Why we chose it | Alternative | Trade-off |
|----------|-----------------|-------------|-----------|
| CSS variables in `globals.css` `:root` | Single source of truth for colors; easy to rebrand from `BRAND.md` later | CSS-in-JS / separate theme file | Requires editing CSS for brand changes |
| Dark mode default (`darkMode: 'class'`, `<html className="dark">`) | Matches the minimalist dark agency style | Light default | Would need rework for light-first |
| System/self-hosted fonts only (`ui-sans-serif` stack) | Light, fast, no web font requests | Google Fonts | Slightly less "designed" typography |
| Placeholder text wordmark instead of inventing a logo | Honesty rule: no invented logos; `public/brand/logo.svg` missing | Draw a custom mark | Risk of imitating a brand; avoided |

## 7. Go concepts and patterns learned

Not applicable — TypeScript/Next.js task.

## 8. Testing explained

No dedicated tests for layout/design. Validated by `npm run build` (compiles
CSS and TSX) and `npm run lint` (no errors). Visuals verified manually at
375/768/1280 px after dev server start.

## 9. Execution walkthrough

The browser loads `app/layout.tsx`, which injects `app/globals.css` (CSS
variables + Tailwind base/components/utilities) and renders `app/header.tsx`
plus `children` (the page). `globals.css` sets `body` to `hsl(var(--background))`
(dark) and `hsl(var(--foreground))` (near-white text). The `prefers-reduced-motion`
media query zeroes animation durations so motion-sensitive users get a static
page.

## 10. Important lessons

- Keep all color tokens in one `:root` block so rebranding is a single-file
  edit.
- Always honor `prefers-reduced-motion` by default; here it is enforced in
  `globals.css` globally.
- A placeholder logo must be explicitly labelled as such so it is never
  mistaken for a real brand mark.

## 11. Questions to test my understanding

1. Where would you change the accent color?
2. Why is there no real `public/brand/logo.svg`?
3. How are animations disabled for users who prefer reduced motion?

## 12. Future considerations

- Necessary now: none.
- Potential improvements later: add `public/brand/logo.svg` and wire it into
  `components/logo.tsx`; add a light-mode toggle if the brand requires it.
- Unnecessary complexity at this stage: a theme provider with localStorage
  persistence.

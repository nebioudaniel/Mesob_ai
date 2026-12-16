# Task-003: Landing page sections

## 1. Task overview

- **Task name and ID:** Landing page sections — task-003
- **Problem being solved:** The home page needed all required content sections
  in honest copy, with the required visual style (split-flap headline, mesob
  table SVG diagram, cursor spotlight, scroll feel, status strip, responsive).
- **Goal:** A complete, responsive, accessible home page plus a privacy page.
- **Why this task is necessary:** It is the product the waitlist page exists to
  promote; all honesty-rule content lives here.
- **Previous task or dependency:** task-002 (design system/layout).

## 2. Architecture and workflow

```
mermaid
flowchart TD
    A[app/page.tsx] --> B[Header]
    A --> C[StatusStrip]
    A --> D[Hero]
    A --> E[ProblemSection]
    A --> F[StepsSection]
    F --> G[MachinesDiagram]
    A --> H[WorksSection]
    A --> I[WhoSection]
    A --> J[FAQ]
    A --> K[WaitlistForm]
    A --> L[Footer]
    M[components/cursor-spotlight.tsx] --> F
    N[app/privacy/page.tsx] --> O[privacy route]
```

## 3. Files changed

| File | Responsibility | Why it exists | What changed |
|------|----------------|---------------|--------------|
| `app/page.tsx` | Home page | Composes all sections in order | Created |
| `components/hero.tsx` | Hero section | Split-flap headline, promise, waitlist CTA | Created |
| `components/split-flap.tsx` | Split-flap (Solari board) | CSS 3D-flip animated headline; no animation library; reduced-motion safe | Created |
| `components/problem-section.tsx` | The problem | 4 problem cards | Created |
| `components/steps-section.tsx` | How it works | 4 steps + diagram | Created |
| `components/machines-diagram.tsx` | Mesob table SVG diagram | 3 machines pooling RAM into a shared table; CSS animation | Created |
| `components/cursor-spotlight.tsx` | Cursor spotlight | Follows pointer in features section; pure CSS glow | Created |
| `components/works-section.tsx` | Works today vs in research | Two-column tested / research block | Created |
| `components/who-section.tsx` | Who it is for | 4 audience cards | Created |
| `components/faq.tsx` | FAQ | 4 honest Q&A (details element) | Created |
| `components/waitlist-form.tsx` | Waitlist form | Email + purpose + consent; honeypot; success/error states | Created |
| `components/status-strip.tsx` | Status strip | Live-looking pool status from tested-only list | Created |
| `components/footer.tsx` | Footer | Links + honesty/placeholder note | Created |
| `app/privacy/page.tsx` | Privacy page | Short privacy statement | Created |
| `app/globals.css` | Design system | Added diagram keyframes (machine-in, draw-line, fill-up) | Extended |

## 4. Functions and methods explained

- `SplitFlap({ words, intervalMs })` (`components/split-flap.tsx`): cycles
  through `words`, flipping each character slot with CSS `rotateX` front/back
  faces. `intervalRef` holds the `setInterval`; a `wordsRef` always points at
  the latest `words` so `flip` stays stable. Honors `prefers-reduced-motion`
  (flips disabled, instant switch).
- `MachinesDiagram()` (`components/machines-diagram.tsx`): inline SVG of 3
  PCs joining a shared table; `machine`/`connector`/`ram-bar` classes animate
  in via keyframes defined in `globals.css`.
- `CursorSpotlight({ children })` (`components/cursor-spotlight.tsx`): tracks
  `mousemove` and positions a `.spotlight` div; leaves hide it. Pure CSS
  drives the glow; the component only tracks coordinates.
- `WaitlistForm()` (`components/waitlist-form.tsx`): controlled form with
  `<label>` on every field, required email/consent, honeypot field hidden via
  `display: none`, submits to `/api/waitlist`, renders success/error/alert
  states.
- `FAQ()`: uses native `<details>/<summary>` for accessible accordions.

## 5. Algorithms and logic

- Split-flap word rotation: `indexRef.current = (indexRef.current + 1) %
  words.length` — constant-time cyclic index.
- Spotlight coordinate tracking: stores `clientX`/`clientY` in React state on
  `mousemove`; CSS positions the glow.

No formal computational algorithm; straightforward procedural UI logic.

## 6. Engineering decisions

| Decision | Why we chose it | Alternative | Trade-off |
|----------|-----------------|-------------|-----------|
| Plain CSS 3D flips for split-flap | Matches "prefer GSAP core or plain CSS/SVG"; no license concern, no bundle weight | GSAP | More code to write, no library dependency |
| Native `<details>` for FAQ | Accessible accordion with no JS | Custom accordion component | Less stylable, but simpler and accessible |
| Inline SVG mesob diagram | No image assets; stays fast; drawn from scratch | Imported illustration | Must draw and maintain SVG by hand |
| Cursor spotlight only in Steps section | Keeps the effect tasteful, not overload | Site-wide spotlight | Could feel gimmicky; limited scope |

## 7. Go concepts and patterns learned

Not applicable — TypeScript/Next.js task.

## 8. Testing explained

No component tests in this task. Validated by:

- `npm run build` — compiles all sections.
- `npm run lint` — no errors.
- Manual dev-server review at 375/768/1280 px (see task-005).

## 9. Execution walkthrough

A visitor lands on `/`. `page.tsx` renders Header → StatusStrip → Hero →
Problem → Steps (inside CursorSpotlight) → Works → Who → FAQ → WaitlistForm →
Footer. The Hero's `SplitFlap` cycles "private → local → pooled" every 4.5s.
The Machines diagram animates in once. Clicking "Join the waitlist" scrolls to
the form (via `href="#waitlist"` and `scroll-behavior: smooth`, disabled under
reduced motion).

## 10. Important lessons

- All honesty-rule claims are confined to the "Works today (tested)" list;
  "In research" items are explicitly not promised.
- The split-flap headline is decorative only; the `aria-label` exposes the
  current word for assistive tech, and inner characters are `aria-hidden`.

## 11. Questions to test my understanding

1. Which section contains the animated mesob-table SVG diagram?
2. How does the split-flap honor `prefers-reduced-motion`?
3. What does the FAQ use for accessible toggles?

## 12. Future considerations

- Necessary now: none.
- Potential improvements later: add `IntersectionObserver` scroll-reveal
  (currently CSS-only feel); reduce hero layout shift on word change.
- Unnecessary complexity at this stage: Framer Motion, a CMS for copy.

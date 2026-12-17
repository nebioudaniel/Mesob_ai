# Task-006: Editorial redesign from the reference zip

## 1. Task overview

- **Task name and ID:** Editorial redesign from the reference zip — task-006
- **Problem being solved:** The landing page did not resemble the supplied
  `interface.zip` reference (minimal dark agency site with a fixed grid, side
  rail, split-flap headline, display typography, bento grid, and highlight
  sweeps). The previous pass was too card-heavy and too small in type.
- **Goal:** Restyle the existing sections to match the reference's look and
  feel — black/green, dark by default with a working white mode, real logo,
  full-screen hero, oversized `Bebas Neue` headings, numbered mono eyebrows,
  sharp corners, hairline grids, and lightweight motion — without copying
  code/assets from the template and without changing any waitlist behavior or
  honest copy.
- **Why this task is necessary:** The product's first impression is the
  landing page; matching the reference direction was the explicit request.
- **Previous task or dependency:** task-002 (design system) and task-003
  (landing sections). All waitlist code from task-004 is untouched.

## 2. Architecture and workflow

```
mermaid
flowchart TD
    A[app/layout.tsx: fonts, theme boot script, grid + grain] --> B[app/page.tsx]
    B --> C[components/side-nav.tsx]
    B --> D[app/header.tsx: mobile bar]
    B --> E[components/hero.tsx: SplitFlap + ScrambleText]
    E --> F[components/status-strip.tsx: marquee]
    E --> G[ProblemSection / StepsSection / WorksSection]
    G --> H[WhoSection -> HighlightText]
    H --> I[FAQ / WaitlistForm / Footer]
    B --> J[components/reveal-on-scroll.tsx]
    A --> K[app/globals.css: HSL tokens + components]
    K --> L[tailwind.config.js: color alpha + font families]
```

## 3. Files changed

| File | Responsibility | Why it exists | What changed |
|------|----------------|---------------|--------------|
| `app/globals.css` | Design tokens + component classes + keyframes | Single source of truth for color, type, motion | Rewritten: fixed HSL tokens (dark + `.light`), zero radius, `.display`, `.eyebrow`, `.btn`, `.panel`, grid/grain, reveal, highlight, flap, marquee, focus states |
| `tailwind.config.js` | Maps CSS variables into Tailwind color utilities | Needed alpha modifiers and font families | Colors now use `hsl(var(--x) / <alpha-value>)`; added `fontFamily.sans/mono/display`; removed unused flap keyframes |
| `app/layout.tsx` | Root shell, fonts, theme boot | Loads IBM Plex Sans/Mono + Bebas Neue; prevents theme flash | New fonts via `next/font/google`; grain overlay div; still sets `dark`/`light` on `<html>` before hydration |
| `components/split-flap.tsx` | Solari-board wordmark | Signature hero element | Rewritten: em-sized tiles with top/bottom halves, staggered flip-in, re-flip on hover, reduced-motion aware |
| `components/scramble-text.tsx` | Hover/focus label scramble | Reference-style micro-interaction without a library | New |
| `components/side-nav.tsx` | Fixed left rail | Reference navigation language | New: logo top, section dots with hover labels and `IntersectionObserver` active state, theme toggle + vertical year at bottom |
| `app/header.tsx` | Mobile top bar | Rail is hidden below `md` | Restyled to logo + theme toggle + Join; `md:hidden` |
| `components/hero.tsx` | Full-screen hero | Reference landing impact | Rewritten: `min-h-screen`, vertical edge label (xl+), split-flap "MESOB", display subtitle, mono paragraph, accent + text CTAs, bottom tag |
| `components/status-strip.tsx` | Pool status ticker | Keeps the "works today" facts visible | Restyled as a CSS marquee with duplicated row and `sr-only` full text |
| `components/problem-section.tsx` | 01 / Context | Same content, editorial layout | Header + hairline 2×2 panel grid with reveal and corner accent on hover |
| `components/steps-section.tsx` | 02 / Method | Same steps | Diagram in a bordered panel + numbered rule-separated rows |
| `components/works-section.tsx` | 03 / Status | "Works today vs research" | Bento grid: featured tile spans 2 columns, other six tiles, full-width "In research" tile |
| `components/who-section.tsx` | 04 / Audience | Same four audiences | Alternating left/right huge Bebas statements with `HighlightText` |
| `components/highlight-text.tsx` | Accent sweep behind a word | Reference highlight effect | New: `IntersectionObserver` toggles `.is-visible`; CSS `::before` scales on X |
| `components/faq.tsx` | 05 / Questions | Same Q&A | Sharp rule-separated `<details>` rows with `+` → `×` rotation |
| `components/waitlist-form.tsx` | 06 / Access | Same form + API payload | Restyled only: mono labels, sharp inputs, accent checkbox, bordered status box; handler unchanged |
| `components/footer.tsx` | Colophon footer | Reference closing section | Three columns (Product, Project, Year) + mono bottom bar with honesty line |
| `components/reveal-on-scroll.tsx` | One observer for `[data-reveal]` | Scroll-in motion without JS per element | New |
| `app/page.tsx` | Composition | Mounts rail, padded content, reveal observer | Updated |
| `app/privacy/page.tsx` | Privacy page | Old classes (`container`, `heading-2`) were removed | Rewritten to match the new system |
| `README.md`, `docs/with-tasks-explained/*` | Docs | Keep instructions truthful | Updated brand/design/logo/theme notes; added this task |

## 4. Functions and methods explained

- `SplitFlap({ text })` renders one `FlapChar` per character. Each tile keeps
  its shown character in state and flips whenever `run` changes (mount, hover).
  A `setTimeout` staggered by `index * 45ms` swaps the character, then removes
  the `is-flipping` class after 200ms. Spaces render as a `.flap-space` gap.
  The board exposes `role="img"` + `aria-label` and hides glyph halves from
  assistive tech.
- `ScrambleText({ text })` scrambles characters with `setInterval` over nine
  ticks, revealing left to right, on `mouseEnter` and `focus`. It returns
  early under reduced motion and clears its timer on unmount.
- `SideNav()` observes section ids (`hero`, `problem`, `how-it-works`,
  `status`, `who`, `faq`, `waitlist`) and moves the accent dot. Buttons call
  `scrollIntoView({ behavior: 'smooth' })`.
- `RevealOnScroll()` queries all `[data-reveal]` nodes once, adds
  `.is-visible` when 15% is visible, and unobserves each node. If
  `IntersectionObserver` is missing or reduced motion is set, it reveals
  everything immediately.
- `HighlightText()` observes its own span at 60% visibility and adds
  `.is-visible`, triggering the `::before` sweep and the text color swap to
  `--accent-foreground`.
- `Hero()`, `Header()`, `Footer()` and the section components are JSX layouts
  with no logic beyond `Hero`'s two client children.
- `WaitlistForm.handleSubmit` is unchanged from task-003/004 (same payload,
  same status machine).

## 5. Algorithms and logic

- **Theme boot:** an inline script in `app/layout.tsx` runs before paint:
  `localStorage['mesob-theme'] === 'light'` removes `dark` and adds `light`;
  anything else forces `dark`. `ThemeToggle` mirrors this on mount so the icon
  matches, and flips both the class and the saved value on click.
- **Observer-per-concern:** one page-level observer handles reveals; the rail,
  highlight spans, and split-flap each own a small observer/timer appropriate
  to their lifetime.
- **Highlight timing:** CSS handles the sweep (`scaleX(0)` → `scaleX(1)` over
  0.9s, 0.1s delay). The class merely gates it, so JS never animates.
- **Marquee:** the status row is rendered twice inside a 200%-wide inline-flex
  track translated `-50%` over 34s; hovering pauses it; reduced motion stops
  it.
- **CSS token correctness fix:** earlier tokens stored bare RGB-like triplets
  (e.g. `--border: 255 255 255 / 0.09`) in `hsl(var(--border))`, which is not
  valid HSL and made some values clamp unpredictably. Tokens are now real HSL
  (`0 0% 17%`, etc.), and Tailwind colors use `hsl(var(--x) / <alpha-value>)`
  so `bg-accent/10`, `text-accent`, etc. are valid.

## 6. Engineering decisions

| Decision | Why we chose it | Alternative | Trade-off |
|----------|-----------------|-------------|-----------|
| Local fonts via `next/font/google` (Bebas Neue, IBM Plex Sans/Mono) | Matches the reference typography exactly; self-hosted at build, no runtime request | System stack | Adds font payload; build downloads from Google (already cached here) |
| No GSAP / Framer Motion | Keep bundle at ~116 kB and avoid license/maintenance burden; CSS + tiny effects reproduce the feel | GSAP (as the reference uses) | No scroll-scrubbing timelines; reveals are entry-only |
| Zero radius + hairline borders everywhere | Core to the editorial reference look | Rounded cards (previous pass) | Less "app-like"; intentional |
| Dark default, light optional, ignoring OS on first visit | Reference is dark; "black/green" was the brand ask | Follow `prefers-color-scheme` | Light-OS users see dark first (they have a visible toggle) |
| Fixed rail `md+`, sticky bar below `md` | Keeps navigation and the logo reachable at all widths | Hamburger menu | Slightly different chrome between breakpoints |
| Bento grid of all seven tested capabilities | Preserves every honest claim while giving the reference's asymmetric grid | Two text lists | More vertical space on mobile |
| `.hl` sweep only on the audience section | Signature moment without overusing motion | Animate every heading | Keep hierarchy calm |
| Reveal gated by `data-reveal` attributes on server markup | No wrapper components needed; works with RSC | Framer `motion` wrappers | Elements start invisible until observed; reduced-motion fallback covers no-JS/edge cases |

## 7. Go concepts and patterns learned

Not applicable — TypeScript/Next.js task. (The Go platform repo was not
touched.)

## 8. Testing explained

Automated:

- `npm run build` — PASS. Routes: `/` 5.31 kB (116 kB First Load JS),
  `/privacy` 703 B, `/api/waitlist` 123 B; shared 103 kB.
- `npm run lint` — PASS (`✔ No ESLint warnings or errors`).
- `npm test` — PASS, 8/8 tests in `app/api/waitlist/route.test.ts`.

Browser verification (puppeteer-core driving the cached Chromium against the
dev server, screenshots at `/tmp/qa/`):

- Desktop 1440×900, dark: hero, `#problem`, `#how-it-works`, `#status`,
  `#who`, `#faq`, `#waitlist`, footer, and full page reviewed.
- Light mode: hero reviewed; tokens switch without broken contrast.
- Mobile 390×844: hero, problem, method, status bento, audience, FAQ,
  waitlist and full page reviewed.
- Tablet 768×1024: hero and full page reviewed.
- Theme toggle clicked: `dark → light → reload stays light → dark`; localStorage
  `mesob-theme` matches.
- Waitlist form end-to-end: `qa-ui@example.com` + consent → success message;
  `not-an-email` → `role="alert"` with "Please enter a valid email address."
- Privacy page at desktop width reviewed.

Issues found and fixed during verification: footer's year column wrapped
(fixed to a 3-column grid at `md+`); the vertical hero label collided with
content at 768px (now `xl` only); the audience heading could shrink to its
max-content width inside right-aligned flex items (now `w-full`); section
headers were cramped side-by-side at 768 (now stack until `lg`).

Not run: Safari/Firefox manual pass, real device testing, automated visual
diffing.

## 9. Execution walkthrough

1. Extracted `interface.zip` into a temp directory and read its tokens,
   layout, hero, sections and animation components as a visual reference.
2. Rebuilt `globals.css` and `tailwind.config.js` (correct HSL tokens, sharp
   components, fonts, utilities) and updated `layout.tsx`; built to confirm
   the fonts resolved.
3. Added the split-flap, scramble text, reveal observer, side rail, mobile
   header and hero; replaced the old hero markup.
4. Reworked problem, method and status into the numbered editorial layout and
   bento grid.
5. Added `HighlightText` + alternating audience statements, FAQ rows,
   restyled waitlist form and colophon footer; updated the privacy page.
6. Started the dev server and iterated against real Chromium screenshots at
   1440/768/390 px, in dark and light mode.
7. Ran build, lint and tests; verified the theme toggle and form flows in the
   browser.
8. Committed in tight groups and pushed each to `origin main`.

## 10. Important lessons

- A huge shortcut for UI matching is to read the reference's CSS tokens and
  component structure first — the font trio, zero radius and `letter-spacing:
  0.3em` mono labels explain most of the "feel".
- `100vh` heroes make tall-window screenshots misleading; screenshot per
  anchor with a real viewport instead.
- Always inspect computed token syntax: `hsl(255 255 255 / 0.09)` silently
  clamps. Real `0 0% 17%` + `<alpha-value>` fixed both color accuracy and
  Tailwind opacity utilities.
- Reveal-on-scroll elements are invisible in full-page screenshots unless the
  browser is scrolled or `prefers-reduced-motion` is emulated — that is a
  testing artifact, not a bug, but it is worth remembering for QA.

## 11. Questions to test my understanding

1. Why does the split-flap board use two clipped halves per tile instead of
   animating the whole character?
2. What does `hsl(var(--border) / <alpha-value>)` enable that the previous
   `hsl(var(--border))` did not?
3. Why is `dark` forced when `localStorage` is empty, and where is that
   decision applied before React runs?
4. How does the page-level `RevealOnScroll` avoid one observer per element,
   and what happens under reduced motion?
5. Why must `.hl` be `display: inline-block` for the highlight sweep to work?
6. Why is the side rail hidden below `md`, and what replaces it?

## 12. Future considerations

- Manual pass in Safari/Firefox (Bebas Neue metrics and `backdrop-filter`
  especially) on real devices.
- A 404 route styled with the same shell, and a real favicon once brand assets
  are final.
- If the reference's scroll-scrubbing parallax is wanted later, consider a
  CSS `animation-timeline: view()` progressive enhancement rather than adding
  GSAP.
- Section layout is content-coupled: adding many more capabilities or FAQs
  should revisit the bento spans and FAQ pagination.

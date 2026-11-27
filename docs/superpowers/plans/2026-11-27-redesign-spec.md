# Portfolio redesign — Ink & Plotter (spec)

Owner-approved direction (mock round, 2026-11-27). Rebuild the **visual system and components** of the
existing site; keep the architecture (TanStack Start + Rsbuild, routes, i18n, SEO, prerender, tests).

Read first: `PRODUCT.md`, `AGENTS.md`, `docs/superpowers/plans/2026-11-27-look-choice.md` (superseded by
this), `src/styles.css`, `src/lib/site.ts`, `src/lib/profile.ts`, `src/components/portfolio/*`,
`src/components/{Header,Footer,Logo}.tsx`.

## The problem being fixed (do not reintroduce)

The previous look was textbook generic: monochrome **editorial-template** (small mono labels + ruled
separators + symmetric restraint), a tiny **uppercase tracked eyebrow above every section**, and two
reflex fonts (**Space Grotesk**, **Plus Jakarta Sans**). All of that is out.

## Concept

A designer-engineer's specimen sheet: **ink on cold off-white paper**, big confident grotesque type, one
coarse plotter/graph-paper grid, registration (crop) marks, real imagery, a couple of deliberate motions.
Monochrome — but _committed_, not timid. Playful on the surface, rigorous underneath.

## Absolute bans (rewrite, don't bend)

- Uppercase tracked "eyebrow" label above every section (or above more than one section).
- Gradient text; glassmorphism; decorative blur.
- `border-left`/`border-right` > 1px colored accents; nested cards; a card for everything.
- Identical card grids (icon + heading + text) repeated.
- A second accent color. **Strictly monochrome** (ink ↔ paper). No colored chips.
- Space Grotesk, Plus Jakarta Sans, Inter, and everything on brand.md's reflex list.
- More than 3 font families; more than 3 weights in use.
- Any color literal outside `src/styles.css` (no hex/rgb in components; oklch only in styles.css).

## Fonts (install these, remove the old)

- **Display:** `@fontsource-variable/bricolage-grotesque` → `--font-display`. Big headings, tight tracking.
- **Body/sans:** `@fontsource-variable/hanken-grotesk` → `--font-sans`.
- **Mono (technical annotations only):** `@fontsource-variable/jetbrains-mono` → `--font-mono`.
- Remove `@fontsource-variable/space-grotesk` and `@fontsource-variable/plus-jakarta-sans`.
- Import in `src/routes/__root.tsx`. Set `font-optical-sizing: auto`.

## Tokens (`src/styles.css`)

True neutral (chroma 0), not warm-cream. Light = paper; dark = ink.

| token                  | light              | dark               |
| ---------------------- | ------------------ | ------------------ |
| `--background`         | `oklch(0.965 0 0)` | `oklch(0.155 0 0)` |
| `--foreground`         | `oklch(0.17 0 0)`  | `oklch(0.95 0 0)`  |
| `--card` / `--popover` | `oklch(0.99 0 0)`  | `oklch(0.205 0 0)` |
| `--surface`            | `oklch(0.93 0 0)`  | `oklch(0.19 0 0)`  |
| `--primary`            | `oklch(0.17 0 0)`  | `oklch(0.95 0 0)`  |
| `--primary-foreground` | `oklch(0.97 0 0)`  | `oklch(0.17 0 0)`  |
| `--muted`              | `oklch(0.92 0 0)`  | `oklch(0.24 0 0)`  |
| `--muted-foreground`   | `oklch(0.44 0 0)`  | `oklch(0.72 0 0)`  |
| `--border`             | `oklch(0.86 0 0)`  | `oklch(0.31 0 0)`  |
| `--frame` (emphasis)   | `oklch(0.17 0 0)`  | `oklch(0.9 0 0)`   |
| `--ring`               | `oklch(0.17 0 0)`  | `oklch(0.95 0 0)`  |

- `--radius: 0.35rem`. No gradients.
- Verify AA: body ≥ 4.5:1, large ≥ 3:1.
- Add a fluid type scale (ratio ≥ 1.33) as tokens: `--text-display`, `--text-h2`, `--text-h3`,
  `--text-lead`, `--text-body`, `--text-small`, `--text-mono`. Display clamp max ≤ 6rem; letter-spacing
  floor ≥ -0.04em. `text-wrap: balance` on h1–h3.
- Keep the `data-contrast='high'` variant (push borders to `--frame`).

## Motifs (utilities in `src/styles.css`)

- `.plotter-grid` — the graph paper: two `repeating-linear-gradient`s, 1px lines at `color-mix` ~5% of
  `--foreground`, 30px cell. Used as a section/hero backdrop with a radial mask so it fades.
- `.reg-marks` — four registration corner ticks (::before/::after, plus an inner span) on framed images.
- `.rule` — a 1px hairline in `--frame`. **Use sparingly** — a full-width section divider, never a
  separator on every block (that was the old tick).
- `.marquee` — the stack band: inverted (`--foreground` bg, `--background` text), slow translate loop,
  `@media (prefers-reduced-motion: reduce) { animation: none }`.
- `.grain` — optional very-low-opacity noise, only if it stays cheap.

## Components

Rebuild `src/components/portfolio/*`. **Vary the section openers** — no repeated scaffold.

- `SectionOpener.tsx` (replaces `SectionHeading.tsx`): props `{ label?: string; title; description?; as?: 'h1' | 'h2'; index?: string }`. Renders an optional mono label (lowercase, no uppercase tracking), a big display title, and an optional description. `label` is used on **at most one section** (Work).
- `Hero.tsx` — asymmetric two-column (stacks under 720px). Left: mono overline `Muhammad Hisyam Kamil — software engineer`, the page's **only `<h1>`** = "Designs that ship.", a lede, and two CTAs (`See the work ↗` solid; `contact@hisyam.net` text link) plus the social row. Right: the portrait in a `.reg-marks` frame with a mono caption. Plotter grid behind with a radial mask.
- `WorkSection.tsx` (replaces `FeaturedProjects.tsx`) — **editorial rows, not a card grid**. Flagship (`Reparin`) is a large row with the real screenshot (`/work/reparin-1600.png`, `srcset` with `-800`), left on desktop / stacked on mobile. The other projects are **typographic rows** (no image): mono meta line (year · kind), big title, one line, plain stack list, links. Alternate image side for the second image row if added. Hover: the title underlines; the row lifts nothing (no card).
- `StackSection.tsx` (replaces `TechStack.tsx`) — a small `SectionOpener` (no label) + the `.marquee` band of tool names, plus a compact grouped list of the groups (Languages / Frontend / Backend & data / Tooling) as plain text, not chips.
- `ExperienceSection.tsx` — a numbered timeline (numbers are legitimate here: it is a real sequence). Each entry: mono period, org (big), role, summary, highlights.
- `AboutPreview.tsx` — no label; a statement + a few plain data pairs (Role, Focus, Now).
- `ContactCta.tsx` — big `Let's build something.`, the email as a large link, socials.
- `Header.tsx` — sticky, hairline bottom border, wordmark `hisyam.net`, links `Work / About / Contact`, language + contrast + theme controls. Under `md`: a compact bar + a **bottom dock** (fixed, `--card` bg, hairline top border, safe-area padding) with Home / Work / About / Contact + a theme button. Keep `inert` on hidden nav; 44px targets.
- `Footer.tsx` — wordmark, short line, nav, email, socials, and a colophon row (`© 2026 …`, `Privacy`, `Credits`).
- `NotFound.tsx`, `Logo.tsx` — restyle to the system.

Keep every existing behaviour: `pageHead()` per route, one `<h1>` per page, `<Trans>` on all UI chrome
(content prose from `profile.ts` stays English-only per the recorded ruling), `prefers-reduced-motion`,
keyboard focus-visible, no `fetch`/`createServerFn`, no new runtime dependency beyond the fonts.

## Imagery

Use `public/portrait-1000.jpg` + `portrait-640.jpg` (srcset) for the Hero, `public/work/reparin-1600.png`

- `reparin-800.png` for the flagship row. Intrinsic `width`/`height`, descriptive alt, the below-fold one
  `loading="lazy"`, the hero portrait `fetchpriority="high"`. Do not invent other image files.

## Motion

- Hero: a single orchestrated entrance — the headline lines mask-reveal, the portrait and CTAs follow with
  a short stagger. Exponential ease-out; no bounce.
- Section reveals: subtle opacity/translate on enter via IntersectionObserver, **but content must be
  visible by default** (do not gate visibility on the transition) — respect reduced motion (instant).
- Marquee: continuous slow loop.
- Hover/focus: title underline, link arrow nudge. Nothing that animates layout.

## Verify

`bun run generate-routes && bun lingui compile && bun run typecheck && bun run lint:check && bun run test && bun run build:static`
(with `PUBLIC_SITE_URL=https://hisyam.net`), then `bun run format` and `bun --bun prettier --check .`.
Confirm: no hex/rgb in `src` (grep clean), one `<h1>` per page, every route prerenders, no console errors.
Update `src/components/__tests__/*` for any renamed nav label.

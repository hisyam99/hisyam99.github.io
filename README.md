# hisyam99.github.io

Personal portfolio of **Muhammad Hisyam Kamil**, a software engineer — built as a bilingual, statically
prerendered site and served from `https://hisyam.net`. No backend, no API calls, no secrets: the deploy
artifact is the **contents** of `dist/client` as plain files.

- Home: `/` — hero, tech stack, featured projects, experience, about preview, contact
- Projects: `/projects` — every project as a case study (problem → role → stack → result)
- About: `/about` — the story, the experience timeline, education and skills
- Contact: `/contact` — email and public profiles
- Privacy: `/privacy`
- Credits: `/credits`
- 404: `404.html` — a real not-found page, prerendered (no soft 404)

## Stack

React 19 · TanStack Router (file-based) + TanStack Start (client bundle only) · Tailwind CSS v4 · Lingui v6
(EN source + ID) · Lucide · Rsbuild 2 · Bun · Rstest · Prettier · Rslint · TypeScript. No UI component
library beyond `src/components/ui/*` and no animation library (CSS keyframes only).

## Commands

```bash
bun install              # install dependencies
bun run dev              # dev server (plain bun, no --bun)
bun run typecheck        # tsc --noEmit
bun run test             # Rstest (note: `bun run test`, not `bun test`)
bun run lint:check       # Rslint, must be clean before commit
bun run format           # Prettier
bun run generate-routes  # regenerate src/routeTree.gen.ts after route changes
bun lingui extract       # re-extract message catalogs (no --bun)
bun lingui compile       # compile catalogs into src/locales/*/messages.ts
bun run build:static     # build + prerender every route into dist/client
```

`bun --bun` for build/test/lint; plain `bun` for `dev` and `lingui`.

## Design language

Editorial **neutral monochrome** (the recorded pick in `docs/superpowers/plans/2026-11-27-look-choice.md`):
near-white paper in light, near-black ink in dark, crisp borders and almost no colour. Typography is the star —
**Space Grotesk** for headings (`--font-display`) and **Plus Jakarta Sans** for body text (`--font-sans`).

Every colour, font, radius and border lives in `src/styles.css`; no component holds a raw colour. Emphasis
lines use `border-frame`, the rest `border-border`. A third appearance, **Increase Contrast**, is wired to the
header's contrast button and lands before first paint.

## Bilingual

English is the message source (`<Trans>` holds EN); Indonesian lives only in `src/locales/id/messages.po`, and
`DEFAULT_LOCALE` is `en`. After changing UI copy: `bun lingui extract`, fill the ID catalog, then
`bun lingui compile`. Content-model prose in `src/lib/profile.ts` (project, experience, skill and education
strings) is English-only in v1 and rendered as data, so it is deliberately **not** translated.

## SEO

Each route owns its head through `pageHead()` in `src/lib/seo.ts`: a unique title, a 120–160 character
description, a **self-referencing canonical**, Open Graph and Twitter tags, and one JSON-LD graph. There is no
canonical or `og:*` in `src/routes/__root.tsx` — a global canonical would de-index every subpage.
`scripts/prerender.mjs` renders each route to its own HTML file and writes `sitemap.xml` and `404.html`.

## Deploy

Static files, no server and no SPA fallback. The build is:
`bun lingui compile && bun run build && node scripts/prerender.mjs` (or `bun run build:static`), and the output
is `dist/client`. Cloudflare Pages and GitHub Pages are both configured. See **[DEPLOY.md](DEPLOY.md)** for the
host settings, the environment variable (`PUBLIC_SITE_URL`), and the manual Search Console step.

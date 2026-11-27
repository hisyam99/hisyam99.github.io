# AGENTS.md — hisyam99.github.io

Personal portfolio of **Muhammad Hisyam Kamil**. Static site: no backend, zero server functions, zero API
calls, zero secrets. The deploy artifact is the **contents** of `dist/client` served as plain files at
`https://hisyam.net`.

## Stack

React 19 · TanStack Router (file-based) + TanStack Start (client bundle only) · Tailwind CSS v4 · Lingui v6
(EN source + ID) · Lucide · Rsbuild 2 · Bun · Rstest · Prettier · Rslint · TypeScript. No UI component library
beyond `src/components/ui/*`, and no animation library: any motion is a CSS keyframe in `src/styles.css`.

## Rules

These are the plan's Global Constraints (`docs/superpowers/plans/2026-11-27-portfolio.md`), kept as repo rules.

- `bun --bun` for build/test/lint. Plain `bun` for `dev` and `lingui`.
- `bun run test`, never `bun test` (the latter runs Bun's own runner and Rstest's APIs are not registered).
- Run `bun run typecheck` as well as `bun run lint:check`: Rsbuild does not type-check on build.
  `bun run format` after edits.
- Never hand-edit `src/routeTree.gen.ts`; run `bun run generate-routes` after route changes.
- English is the message source (`<Trans>` holds EN); Indonesian lives only in the `id` catalog.
  `DEFAULT_LOCALE` is `en` (`src/lib/locale-constants.ts`). After adding or changing UI copy, run
  `bun lingui extract`, fill `src/locales/id/messages.po`, then `bun lingui compile`.
- Content-model prose in `src/lib/profile.ts` (project, experience, skill and education strings) is
  **English-only in v1** and rendered as data, so it is **not** in the catalog — do not wrap or translate it.
  Only UI chrome is bilingual.
- Identity — name, role, tagline, contact email, social URLs and `SITE_URL` — lives in `src/lib/site.ts`;
  projects, experience, education and skills live in `src/lib/profile.ts`.
- Colours, fonts, shadows and gradients live only in `src/styles.css`; no stray hex/rgb literal and no second
  theming layer. Use `border-frame` for emphasis lines and `border-border` for the rest.
- No `createServerFn`, no `fetch`, no server-side environment. Every variable is a build-time `PUBLIC_*`
  inlined by rsbuild; `.env.example` lists them and `scripts/check-env.mjs` fails the build when one is
  missing or unusable. Keep `.env.example`, `ImportMetaEnv` in `src/global.d.ts` and that script in step.
- Canonical site URL is exactly `https://hisyam.net` (`SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'`).
- The deploy artifact is the **contents** of `dist/client`, served as files, **no SPA fallback**: every route
  is a real file and an unknown path must answer a real `404.html`. Do not add a catch-all rewrite to
  `index.html` — that turns every junk URL into a soft 404.
- Version control is plain `git` on this repository's working branch, per the top-level `AGENTS.md`.

## SEO

Search engines see the prerendered HTML, so the rules live at the route level:

- Every route owns its own `head` through `pageHead()` in `src/lib/seo.ts`: a unique title, a 120–160
  character description, a **self-referencing canonical**, Open Graph and Twitter tags, and one JSON-LD graph
  (`Person`, `Organization`, `WebSite`, the page node, a `BreadcrumbList` off the home page and an `ItemList`
  on `/projects`).
- Never set a canonical, `og:*` or JSON-LD in `src/routes/__root.tsx`: a global canonical de-indexes every
  subpage. The root keeps only what a route cannot supply (`charSet`, viewport, a fallback title/description,
  the stylesheet and the web manifest).
- Exactly one `<h1>` per page — the page title, through `<SectionHeading as="h1">`. Section headings stay `<h2>`.
- Adding a page means adding it to the `routes` array in `scripts/prerender.mjs`; that array drives both the
  prerender and `sitemap.xml`. A route that is not listed is not prerendered and not in the sitemap.
- `public/robots.txt` points at the sitemap. Keep the descriptions honest and distinct per page.

## Routes

`/` home · `/projects` · `/about` · `/contact` · `/privacy` · `/credits`, all under the `_public` layout
(Header + Outlet + Footer). Unknown paths answer the prerendered `404.html` (`notFoundComponent` in
`__root.tsx`).

| Path        | File                              | What it is                                                              |
| ----------- | --------------------------------- | ----------------------------------------------------------------------- |
| `/`         | `src/routes/_public/index.tsx`    | Hero, tech stack, featured projects, experience, about preview, contact |
| `/projects` | `src/routes/_public/projects.tsx` | Every project as a case study                                           |
| `/about`    | `src/routes/_public/about.tsx`    | Story, experience, education, skills                                    |
| `/contact`  | `src/routes/_public/contact.tsx`  | Email and social profiles                                               |
| `/privacy`  | `src/routes/_public/privacy.tsx`  | The privacy note                                                        |
| `/credits`  | `src/routes/_public/credits.tsx`  | Fonts, marks, libraries and licences                                    |
| 404         | `src/components/NotFound.tsx`     | Not-found page, prerendered to `dist/client/404.html`                   |

## Where content comes from

- Identity is fixed in `src/lib/site.ts`; `TAGLINE` and everything in `src/lib/profile.ts` are owner-reviewed
  draft copy, not final prose.
- `/credits` lists the actual fonts, marks, libraries and tools drawn from `package.json` and
  `src/routes/__root.tsx`; keep it accurate when a dependency changes.
- `public/llms.txt` is the agent-facing summary of the pages; update it when the route set changes.

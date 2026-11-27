# Portfolio — Design

- **Date:** 2026-11-27
- **Branch:** `v2/dev` (repo `hisyam99.github.io`)
- **Canonical site:** `https://hisyam.net` (owner's current live portfolio)
- **Status:** awaiting owner approval of this document
- **Base:** `game-67-1-web` (SpaceSheep web), stripped of all game content and assets

## Intent and why

A personal portfolio that presents **Muhammad Hisyam Kamil** as a **software engineer**. The
audience is general — recruiters, peers, collaborators, anyone who lands on it — so the site
leads with what he builds and how he works. It **replaces the current Qwik portfolio at
`hisyam.net`**, which is retired along with the rest of the old stack.

The point is personal image: a fast, modern, bilingual, accessible portfolio whose _craft_ is
itself part of the portfolio.

## Goals

- One modern stack, the same one the owner already uses: React 19 · TanStack Router
  (file-based) + TanStack Start (client bundle only) · Tailwind v4 · Lingui v6 (EN source +
  ID) · Lucide · Rsbuild 2 · Bun · Rstest.
- A **static** artifact (`dist/client`) deployable to **Cloudflare Pages** and **GitHub
  Pages** from the same build, with no server anywhere, both serving the canonical
  `https://hisyam.net`.
- Production-quality SEO: per-page canonical, Open Graph, one JSON-LD graph, `sitemap.xml`,
  a real `404.html`.
- Accessibility: light / dark / system **and** a high-contrast appearance; reduced-motion
  respected; landmarks and one `<h1>` per page.
- A documented `.env.example` listing every build-time variable (owner's explicit request).

## Non-goals

- No backend, no server functions, no runtime API calls, no secrets.
- No CMS. Content lives in typed data files plus Lingui catalogs.
- No blog and no class-schedule page in v1 (the owner is rebuilding from scratch; the old
  `/blog` and `/schedule` are dropped).
- No contact-form backend; contact is `mailto:` and social links.

## Anti-goals (a failure even if it technically works)

- A site that still smells like a game landing page: farm palette, "playtest" CTAs, store
  badges, `VideoGame` structured data, or any SpaceSheep/MineRail copy.
- Carrying over old code or old copy instead of building fresh.
- Dead or stubbed pages that let search engines index nothing useful.
- A deploy that looks successful but silently lost its configuration.

## Constraints and owner decisions

- **Owner decisions (locked):**
  - Base on the newest reference (`game-67-1-web`), strip every game file, asset and string.
  - **Build from scratch** — retire all old content (`/blog`, `/schedule`, old projects copy);
    new content supplied by the owner (drafted then reviewed).
  - **Canonical URL `https://hisyam.net`**; deploy to **Cloudflare Pages and GitHub Pages**.
  - **Deno Deploy is retired.**
  - Old URLs get a clean 404 (no redirects).
  - `.env.example` must exist and document every variable.
- TanStack Start has no GitHub Pages target; the adjustment is prerendering at build time
  (see Deploy). The server bundle is build-time only and is never uploaded.
- The reference working trees are read-only. The base is the **working-tree snapshot** of
  `game-67-1-web` (its `.git` is a broken worktree pointer). Its only missing local module is
  `src/components/theme-provider.tsx` (verified against every local import); that file is
  recovered from the **`minerail/web` git commit** with `git show` (read-only).
- `PUBLIC_*` variables are inlined at build time; nothing is read at deploy time.
- The deploy artifact is the **contents** of `dist/client`, served as files with a real 404
  and no SPA fallback.

## Approaches considered

- **A — base on `game-67-1-web`, merge the missing `theme-provider.tsx` from `minerail/web`
  (CHOSEN).** Newest and most complete: Cloudflare deploy, SEO/JSON-LD, env validation,
  sitemap, 404. Bring in the one missing file; strip all game code, assets and copy.
- **B — base on `minerail/web`.** Cleaner shell, but no SEO, sitemap, 404 or Cloudflare
  tooling. Loses work the owner already did.
- **C — keep Qwik and redesign.** Rejected: the owner asked for this stack.
- **D — clone `game-67-1-web` verbatim including game content.** Rejected: that is a game
  site, not a portfolio.

## How it is built

### Repository after the wipe

The branch is emptied first (`src/`, `adapters/`, `public/`, `qwik.env.d.ts`, `vite.config.mts`,
`eslint.config.js`, `package.json`, `bun.lock`, `tsconfig.json`, old workflows, old README),
keeping `.git` and this `docs/` folder. Then the cleaned base is laid down:

```
.github/workflows/deploy-pages.yml   GitHub Pages build + publish
.env.example                         documents every PUBLIC_* build variable
public/                              static assets, _headers, manifest, robots, llms.txt
scripts/prerender.mjs                prerender + 404.html + sitemap.xml
scripts/check-env.mjs                build-time env validation
src/                                 the site
AGENTS.md · DEPLOY.md · README.md
docs/superpowers/specs/2026-11-27-portfolio-design.md
```

### Identity and content model — fresh

- `src/lib/site.ts` — single source of truth: `SITE_URL` (`https://hisyam.net`),
  `OWNER_NAME`, `ROLE`, `TAGLINE`, `CONTACT_EMAIL`, `GITHUB_URL`, `LINKEDIN_URL`,
  `RESUME_URL`, social list.
- `src/lib/profile.ts` (new) — typed `EXPERIENCE[]`, `EDUCATION[]`, `SKILLS[]`, `PROJECTS[]`
  (each: slug, name, summary, role, stack, links, image). Replaces `team.ts`, `faq.ts` and
  the game constants.
- Content is **drafted fresh and reviewed by the owner** before launch; the retired live site
  is used only as a factual reference (name, links), not copied.

### Routes

Under the `_public` layout (Header + Outlet + Footer):

| Route       | Page                                                                              |
| ----------- | --------------------------------------------------------------------------------- |
| `/`         | Home: hero, tech stack, featured projects, experience, about preview, contact CTA |
| `/projects` | Projects as case studies (problem → role → stack → result)                        |
| `/about`    | Story, experience timeline, education, skills                                     |
| `/contact`  | Email + social links                                                              |
| `/privacy`  | Privacy                                                                           |
| `/credits`  | Asset and library credits                                                         |
| 404         | Real not-found page, prerendered; old `/blog` and `/schedule` land here           |

`/projects/$slug` detail pages are **left to the builder**: implement if the project count
justifies it, otherwise rich sections on `/projects`. The builder decides and says so.

### Visual identity — owner's call, mockups first

The base's palette mirrors the game (`--hay`, `--barn`, `--river`, `--alien`, Lilita One). For
an engineer's portfolio this is replaced with the owner's own identity. **No mockups have been
shown yet.** The builder will present 2–3 look options as an HTML page and get a pick before
styling. Until then, the tokens stay structurally identical but neutral.

### Theming and accessibility

Keep `ThemeProvider` (light/dark/system, no-flash script) + `ModeToggle` + `ContrastToggle` +
the `data-contrast` high-contrast variant. Retheme tokens in `src/styles.css` only; no second
theming layer and no stray hex literals (per the base's rules).

### i18n — settled: bilingual EN + ID, single URL

English is the message source (`<Trans>` holds EN); Indonesian lives in the `id` catalog,
matching the base's Lingui setup. The language switch is **client-side on one URL**, so the ID
version is not separately indexed (same behaviour as both references). The owner reviews the
Indonesian copy. Moving to localized `/id/*` routes with `hreflang` is a later change, not v1.

### SEO

Keep `src/lib/seo.ts` and the per-route `pageHead()` pattern. Replace the game entity with
engineering entities: `Person` + `ProfilePage` on `/`, `WebSite`/`Organization`, and an
`ItemList` of projects. Every canonical is `https://hisyam.net`. Update the `routes` array in
`scripts/prerender.mjs` (it drives both prerender and `sitemap.xml`). Keep the real `404.html`
and no catch-all rewrite.

### Deploy — both hosts, one static build, canonical `hisyam.net`

Both hosts serve the **same prerendered `dist/client`**. TanStack Start is not needed on GitHub
Pages because the site is prerendered at build time.

- **Cloudflare Pages** — build command `bun lingui compile && bun run build && node
scripts/prerender.mjs`, output `dist/client`, env `PUBLIC_SITE_URL=https://hisyam.net`.
  `public/_headers` as in the base. **Deno Deploy is removed** (`.github/workflows/deploy.yml`
  deleted).
- **GitHub Pages** — a new `.github/workflows/deploy-pages.yml`: install Bun, build +
  prerender, upload `dist/client`, add `.nojekyll`. Runs on push to `main` and on manual
  dispatch. The repo is a user site (`hisyam99.github.io`) and also the origin behind
  `hisyam.net` today; `hisyam.net` stays canonical, so the `*.github.io` copy canonicalises
  away.
- `.env.example` documents every `PUBLIC_*` variable (site URL, contact/social, resume), kept
  in step with `ImportMetaEnv` in `src/global.d.ts` and `scripts/check-env.mjs`.

### What is deleted from the base

All of `src/components/spacesheep/**` (playtest CTAs and dialogs, store badges, store-soon
dialog, team cover, hero-playtest, `kit.tsx`, `marks.tsx`, every game section), `src/lib/team.ts`,
the game-specific `src/lib/site.ts` constants, the game `faq.ts`, `public/shots/**`,
`public/badges/**`, `public/audio/**`, `public/playtest/**`, `public/team/**`, `public/og.jpg`,
`media-src/**`, and every SpaceSheep string. `DEPLOY.md`, `README.md`, `AGENTS.md` and
`llms.txt` are rewritten for a portfolio.

## What is left to the builder (settled while planning, not a question)

- Whether `/projects/$slug` detail pages exist.
- Exact component decomposition and section order beyond the route table.
- Test coverage details; at minimum the build, `typecheck`, `lint:check` and `rstest` stay
  green, including an updated `src/lib/site.test.ts`.
- `.nojekyll`, `CNAME` and workflow specifics for GitHub Pages.

## Open items for the owner

1. **Visual direction** — chosen from mockups before styling.
2. **Real content** — projects, experience, education, skills, social handles, photo,
   resume URL; drafted fresh, then reviewed.

# Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Qwik portfolio in `hisyam99.github.io` (branch `v2/dev`) with a fresh, bilingual, static software-engineer portfolio built on the SpaceSheep web stack, deployable to both Cloudflare Pages and GitHub Pages at `https://hisyam.net`.

**Architecture:** Wipe the branch, lay down the cleaned `game-67-1-web` base (React 19 + TanStack Router/Start client bundle + Rsbuild 2 + Tailwind v4 + Lingui v6), strip every game file/asset/string, and build portfolio routes on top. Prerender at build time to pure static files in `dist/client`; the same artifact is served by Cloudflare Pages and GitHub Pages. No server, no backend.

**Tech Stack:** React 19 · TanStack Router (file-based) + TanStack Start (client bundle only) · Tailwind CSS v4 · Lingui v6 (EN source + ID) · Lucide · Rsbuild 2 · Bun · Rstest · Prettier · Rslint · TypeScript.

**Spec:** `docs/superpowers/specs/2026-11-27-portfolio-design.md`

## Global Constraints

- Stack: React 19 · TanStack Router + TanStack Start (client bundle only) · Tailwind CSS v4 · Lingui v6 · Lucide · Rsbuild 2 · Bun · Rstest. No UI component library beyond `src/components/ui/*`, no animation library (CSS keyframes only).
- `bun --bun` for build/test/lint; plain `bun` for `dev` and `lingui` commands.
- Never hand-edit `src/routeTree.gen.ts`; run `bun run generate-routes` after route changes.
- English is the message source (`<Trans>` holds EN); Indonesian lives only in the `id` catalog. `DEFAULT_LOCALE = 'en'` in `src/lib/locale-constants.ts`.
- No `createServerFn`, no `fetch`, no server-side environment. Every variable is a build-time `PUBLIC_*` inlined by rsbuild.
- Canonical site URL is exactly `https://hisyam.net`.
- Deploy artifact is the **contents** of `dist/client`, served as files, **no SPA fallback**; unknown paths must answer a real `404.html`.
- Colors, fonts, shadows and gradients live only in `src/styles.css`; no stray hex literals and no second theming layer.
- `bun run format` after edits; `bun run lint:check` and `bun run typecheck` clean before every commit.
- `.env.example` documents every `PUBLIC_*` variable; keep it in step with `ImportMetaEnv` in `src/global.d.ts` and the checks in `scripts/check-env.mjs`.
- Every route states its own canonical/OG/JSON-LD via `pageHead()`; never set a canonical or `og:*` in `src/routes/__root.tsx`.
- Version control is **GitButler** (`but`), per this repository's `AGENTS.md`. Every "Commit" step below is executed with GitButler's equivalent on this session's dedicated branch, not raw `git commit`.

## Review Focus

These are the failure modes the spec implies but no single task's tests fully exercise. Each names the condition, the expected behavior, and the task that owns its test.

1. **A route missing from the prerender list** — `scripts/prerender.mjs` drives both the prerendered HTML and `sitemap.xml`, so a route not listed there ships no HTML file and is absent from the sitemap. Expected: every entry in the route table has a file in `dist/client`. Owned by Task 7.
2. **Canonical/OG set globally** — a canonical or `og:*` in `__root.tsx` canonicalises every subpage to the home page and de-indexes them. Expected: each page's canonical self-references. Owned by Task 7.
3. **`PUBLIC_SITE_URL` unset at build** — canonical links, `og:url` and `sitemap.xml` fall back to the hardcoded URL. Expected: the build refuses or warns, and the emitted HTML carries `https://hisyam.net`. Owned by Task 8.
4. **GitHub Pages asset 404s** — files or folders beginning with `_` are ignored by Jekyll without `.nojekyll`, and a catch-all rewrite turns junk URLs into soft 404s. Expected: `.nojekyll` present and no catch-all rewrite. Owned by Task 8.
5. **Untranslated or un-extracted strings** — user-visible text not wrapped in `<Trans>`/`msg` never reaches the catalog; an uncompiled catalog shows raw IDs. Expected: `bun lingui extract` reports no new untracked strings and the ID page shows Indonesian. Owned by Task 9 (final verification) with checks in Tasks 5–6.

---

### Task 1: Wipe the branch and scaffold the cleaned build pipeline

**Files:**

- Delete: `src/**`, `adapters/**`, `public/**`, `qwik.env.d.ts`, `vite.config.mts`, `eslint.config.js`, `tsconfig.json`, `bun.lock`, `package.json`, `README.md`, `.github/workflows/deploy.yml`, `.github/workflows/static.yml`, `.sonarlint/**`, `.vscode/**` (keep `.git/**` and `docs/**`)
- Create: `package.json`, `tsconfig.json`, `rsbuild.config.ts`, `rslint.config.ts`, `rstest.config.ts`, `lingui.config.ts`, `tsr.config.json`, `.prettierrc`, `.prettierignore`, `.gitignore`, `.env.example`, `src/start.ts`, `src/router.tsx`, `src/routeTree.gen.ts`, `src/global.d.ts`, `src/i18n.ts`, `src/lib/locale-constants.ts`, `src/lib/utils.ts`, `src/components/NotFound.tsx`, `src/routes/__root.tsx`, `src/routes/_public.tsx`, `src/routes/_public/index.tsx`, `src/styles.css`, `scripts/prerender.mjs`, `scripts/check-env.mjs`

**Interfaces:**

- Produces: a buildable TanStack Start static app; `bun run build:static` emits `dist/client/index.html` and `dist/client/404.html`. `SITE_URL` sourced from `import.meta.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'`.
- Consumes: the read-only base at `/Users/hisyam/Documents/10-Akademik/Apple-Developer-Academy/CHALLENGE/C67/SOURCE_CODE/game-67-1-web` (configs, `scripts/prerender.mjs`, `scripts/check-env.mjs`), and `theme-provider.tsx` recovered from the `minerail/web` git commit with `git show HEAD:web/src/components/theme-provider.tsx` run inside `/Users/hisyam/Documents/10-Akademik/Apple-Developer-Academy/BRIDGE/B5/gamejam/minerail` (read-only).

- [ ] **Step 1: Empty the branch, keeping only `.git` and `docs/`.**

Run (from repo root): remove the listed files/dirs. Verify `git status` shows the deletions and `docs/superpowers/specs/2026-11-27-portfolio-design.md` is intact.

- [ ] **Step 2: Copy the cleaned base configs and scripts.**

Copy from the base and rename the project: `package.json` (`"name": "hisyam-portfolio"`), `tsconfig.json`, `rsbuild.config.ts`, `rslint.config.ts`, `rstest.config.ts`, `lingui.config.ts`, `tsr.config.json`, `.prettierrc`, `.prettierignore`, `.gitignore`, `scripts/prerender.mjs`, `scripts/check-env.mjs`, `src/start.ts`, `src/router.tsx`, `src/i18n.ts`, `src/lib/locale-constants.ts`, `src/lib/utils.ts`, `src/global.d.ts`. In `scripts/prerender.mjs` set the routes array to `['/']` and the fallback URL to `https://hisyam.net`.

- [ ] **Step 3: Write the minimal root, layout and home placeholder.**

Create `src/routes/__root.tsx` (head with `charSet`, viewport, a fallback title/description only — no canonical/OG — wrapping `I18nProvider` + `ThemeProvider`), `src/routes/_public.tsx` (Header + Outlet + Footer placeholder), `src/routes/_public/index.tsx` (one `<h1>`), `src/components/NotFound.tsx`, `src/styles.css` (keeps the neutral token **slots** from the base: `--background`, `--foreground`, `--primary`, `--radius`, `--font-sans`, `--font-display`, `@theme inline` mapping), and `.env.example` with `PUBLIC_SITE_URL="https://hisyam.net"`.

- [ ] **Step 4: Generate routes and verify the pipeline.**

Run: `bun install && bun run generate-routes && bun run typecheck && bun run lint:check && bun lingui compile && bun run build:static`
Expected: exit 0; `dist/client/index.html` and `dist/client/404.html` and `dist/client/sitemap.xml` exist; `dist/client/index.html` contains `https://hisyam.net`.

- [ ] **Step 5: Commit.**

```bash
git add -A
git commit -m "chore: wipe branch and scaffold portfolio build pipeline"
```

### Task 2: App shell — theme, i18n and layout

**Files:**

- Create: `src/components/theme-provider.tsx`, `src/components/mode-toggle.tsx`, `src/components/contrast-toggle.tsx`, `src/components/Logo.tsx`, `src/components/Header.tsx`, `src/components/Footer.tsx`, `src/components/ui/button.tsx`
- Modify: `src/routes/_public.tsx`, `src/routes/__root.tsx`

**Interfaces:**

- Consumes: `SITE_URL`, `OWNER_NAME` (Task 3) — until Task 3 lands, read them from `src/lib/site.ts` created here as a stub with `OWNER_NAME` and `SITE_URL`.
- Produces: `<Header/>`, `<Footer/>`, `<Logo to="/"/>`, `ThemeProvider({ defaultTheme, storageKey })`, `ModeToggle`, `ContrastToggle`, `getContrastScript(): string`. Layout renders `<html lang>` + `I18nProvider` + `ThemeProvider`, with the contrast script inline before first paint.

- [ ] **Step 1: Copy `theme-provider.tsx` from the base commit.**

Run inside the minerail reference: `git show HEAD:web/src/components/theme-provider.tsx > <repo>/src/components/theme-provider.tsx`. Copy `mode-toggle.tsx`, `contrast-toggle.tsx`, `Logo.tsx`, `ui/button.tsx` from the base working tree.

- [ ] **Step 2: Write Header, Footer and wire the layout.**

Header: `fixed` bar, `Logo`, nav links `Home / Projects / About / Contact`, language toggle (`activateLocale` + `LOCALE_LABELS`), `ContrastToggle`, `ModeToggle`, mobile menu. Footer: owner name, nav links, email, socials, current year. Remove all playtest/store/game references from the copied base components.

- [ ] **Step 3: Add a component smoke test.**

Test file `src/components/__tests__/shell.test.tsx`: render the layout with a test i18n instance; assert exactly one `<h1>` on the home placeholder and that a Header nav link labelled `Projects` exists.

- [ ] **Step 4: Verify.**

Run: `bun run test && bun run typecheck && bun run lint:check`
Expected: PASS.

- [ ] **Step 5: Commit.**

```bash
git add -A
git commit -m "feat: app shell with theme, i18n and layout"
```

### Task 3: Identity and content model

**Files:**

- Create: `src/lib/site.ts` (replace stub), `src/lib/profile.ts`, `src/lib/site.test.ts`, `src/lib/profile.test.ts`
- Modify: `src/components/Footer.tsx` (wire `CONTACT_EMAIL` and `SOCIALS` — the shell deferred them here)

**Interfaces:**

- Produces:
  - `src/lib/site.ts`: `SITE_URL: string`, `OWNER_NAME: string`, `ROLE: string`, `TAGLINE: string`, `CONTACT_EMAIL: string`, `GITHUB_URL: string`, `LINKEDIN_URL: string`, `RESUME_URL: string`, `SOCIALS: readonly { label: string; url: string; icon: 'github' | 'linkedin' | 'twitter' | 'mail' }[]`.
  - `src/lib/profile.ts`: `type Project = { slug: string; name: string; summary: string; role: string; stack: readonly string[]; links: { live?: string; code?: string }; image?: string }`; `PROJECTS: readonly Project[]`; `type Experience = { org: string; role: string; period: string; summary: string; highlights: readonly string[] }`; `EXPERIENCE: readonly Experience[]`; `type Education = { school: string; program: string; period: string }`; `EDUCATION: readonly Education[]`; `SKILLS: readonly { group: string; items: readonly string[] }[]`.

- [ ] **Step 1: Write failing tests.**

`src/lib/site.test.ts`: assert `SITE_URL === 'https://hisyam.net'`, `CONTACT_EMAIL` matches an email regex, and every `SOCIALS[].url` starts with `https://`. `src/lib/profile.test.ts`: assert `PROJECTS.length > 0`, all `slug` values are unique and match `^[a-z0-9-]+$`, and every project has at least one of `links.live`/`links.code`.

- [ ] **Step 2: Run the tests to confirm they fail.**

Run: `bun run test`
Expected: FAIL (modules/data missing).

- [ ] **Step 3: Fill `site.ts` and `profile.ts`.**

Identity is fixed: `OWNER_NAME = 'Muhammad Hisyam Kamil'`, `ROLE = 'Software Engineer'`, `SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'`. Content is **owner-supplied, drafted fresh and marked for review** (the spec retires the old copy); the implementer drafts a first pass and the owner corrects it in review.

- [ ] **Step 4: Run the tests to confirm they pass.**

Run: `bun run test && bun run typecheck`
Expected: PASS.

- [ ] **Step 5: Wire identity into the Footer.**

Replace the shell's placeholder email with `CONTACT_EMAIL` and render `SOCIALS` as accessible links (label + icon) in `src/components/Footer.tsx`. Leave the Header nav as plain `<a>` — Task 6 converts it to `<Link>`.

- [ ] **Step 6: Commit.**

```bash
git add -A
git commit -m "feat: identity and typed content model"
```

### Task 4: Visual identity — mockups, then tokens

**Files:**

- Create: `docs/superpowers/plans/2026-11-27-look-choice.md` (the recorded pick)
- Modify: `src/styles.css`, `src/routes/__root.tsx` (font imports), `package.json` (`@fontsource-*` deps)

**Interfaces:**

- Consumes: the neutral token slots from Task 1.
- Produces: the final palette, gradients, shadows, radius and fonts in `src/styles.css`, and the chosen `@fontsource-*` imports. No component reads a raw color.

- [ ] **Step 1: Present 2–3 look options and get the owner's pick.**

Render an HTML page with three concrete options (candidate directions: light-technical; dark-bold; neutral-monochrome), each showing a hero, a project card and a nav in that palette and type. Get the owner's choice, then record the values (palette, fonts, radius) in `docs/superpowers/plans/2026-11-27-look-choice.md`.

- [ ] **Step 2: Apply tokens and fonts.**

Edit `src/styles.css`: set the light/dark values for `--background`, `--foreground`, `--primary`, `--primary-foreground`, `--muted`, `--border`, `--card`, `--accent`, `--radius`, gradients and shadows to the recorded pick; keep the `@theme inline` mapping and the `data-contrast='high'` variant. Add the chosen `@fontsource` packages to `package.json` and import them in `src/routes/__root.tsx`.

- [ ] **Step 3: Verify no stray literals and a clean build.**

Run: `grep -rnE "#[0-9a-fA-F]{3,8}" src/components src/routes` → expect no matches (all color via tokens); then `bun run build:static && bun run lint:check && bun run typecheck`.

- [ ] **Step 4: Commit.**

```bash
git add -A
git commit -m "feat: portfolio visual identity tokens and fonts"
```

### Task 5: Home page sections

**Files:**

- Create: `src/components/portfolio/SectionHeading.tsx`, `Hero.tsx`, `TechStack.tsx`, `FeaturedProjects.tsx`, `Experience.tsx`, `AboutPreview.tsx`, `ContactCta.tsx`
- Modify: `src/routes/_public/index.tsx`

**Interfaces:**

- Consumes: `PROJECTS`, `EXPERIENCE`, `SKILLS` (Task 3); `SITE_URL`, `TAGLINE`, `SOCIALS` (Task 3); token classes (Task 4).
- Produces: `<Hero/>`, `<TechStack/>`, `<FeaturedProjects/>`, `<Experience/>`, `<AboutPreview/>`, `<ContactCta/>`; `SectionHeading({ eyebrow, title, description?, as?: 'h1' | 'h2' })`.

- [ ] **Step 1: Build the sections.**

Each section renders real data from `profile.ts`; no placeholder copy. `Hero` owns the page's single `<h1>`. Every user-visible string is wrapped in `<Trans>`/`msg` (Global Constraints).

- [ ] **Step 2: Compose the home route.**

`src/routes/_public/index.tsx` renders the sections in order: Hero, TechStack, FeaturedProjects, Experience, AboutPreview, ContactCta.

- [ ] **Step 3: Verify.**

Run: `bun run test && bun run typecheck && bun run lint:check && bun run build:static`
Expected: PASS; exactly one `<h1>` in `dist/client/index.html`.

- [ ] **Step 4: Commit.**

```bash
git add -A
git commit -m "feat: home page sections"
```

### Task 6: Projects, About, Contact, Privacy, Credits pages

**Files:**

- Create: `src/routes/_public/projects.tsx`, `src/routes/_public/about.tsx`, `src/routes/_public/contact.tsx`, `src/routes/_public/privacy.tsx`, `src/routes/_public/credits.tsx`
- Create (builder's call, if project count ≥ 4): `src/routes/_public/projects.$slug.tsx` + `src/components/portfolio/ProjectCard.tsx`
- Modify: `src/components/Header.tsx` / `Footer.tsx` nav if needed

**Interfaces:**

- Consumes: `PROJECTS`, `EXPERIENCE`, `EDUCATION`, `SKILLS` (Task 3); `pageHead()` (Task 7 — until then, plain `head`).
- Produces: the routes above; `ProjectCard({ project })` when `$slug` pages exist.

- [ ] **Step 1: Build the pages.**

`/projects` renders each project as a case study (problem → role → stack → result). `/about` renders story + `EXPERIENCE` timeline + `EDUCATION` + `SKILLS`. `/contact` renders email + `SOCIALS`. `/privacy` and `/credits` render static copy (credits list every asset/library actually used). Decide and record whether `/projects/$slug` exists.

- [ ] **Step 2: Verify.**

Run: `bun run typecheck && bun run lint:check && bun run build:static`
Expected: PASS; a file exists under `dist/client` for each route.

- [ ] **Step 3: Commit.**

```bash
git add -A
git commit -m "feat: projects, about, contact, privacy and credits pages"
```

### Task 7: SEO, prerender, sitemap and 404

**Files:**

- Create: `src/lib/seo.ts`
- Modify: every `src/routes/_public/*.tsx` (call `pageHead()`), `scripts/prerender.mjs`

**Interfaces:**

- Produces: `pageHead(seo: PageSeo)` returning `{ meta, links, scripts }`; `PageSeo = { path: string; title: string; description: string; trail?: string[]; projects?: readonly Project[] }`. JSON-LD graph: `Person` + `ProfilePage` on `/`, `WebSite` + `Organization`, `BreadcrumbList` off `/`, `ItemList` of projects on `/projects`.

- [ ] **Step 1: Write `seo.ts` and wire every route.**

Each route calls `pageHead()` with its own title (120–160 char description), self-referencing canonical `https://hisyam.net<path>`, OG/Twitter tags, and the JSON-LD graph. Root keeps no canonical/OG.

- [ ] **Step 2: Update the prerender route list.**

Set `scripts/prerender.mjs` `routes` to every public path; it drives both the HTML files and `sitemap.xml`. Confirm the `404.html` block stays.

- [ ] **Step 3: Add a test and verify.**

Test `src/lib/seo.test.ts`: `pageHead({ path: '/projects', ... }).links[0].href === 'https://hisyam.net/projects'`, and the JSON-LD contains a `Person` node. Run: `bun run test && bun run build:static`. Assert `dist/client/sitemap.xml` lists every route and each route's HTML has a self-referencing canonical.

- [ ] **Step 4: Commit.**

```bash
git add -A
git commit -m "feat: per-page SEO, sitemap and 404 prerender"
```

### Task 8: Deploy — Cloudflare Pages and GitHub Pages

**Files:**

- Create: `public/_headers`, `public/.nojekyll`, `public/robots.txt`, `public/manifest.json`, `public/llms.txt`, `.github/workflows/deploy-pages.yml`, `DEPLOY.md`
- Modify: `.env.example`, `scripts/check-env.mjs`, `src/global.d.ts`, `package.json` (`build` script runs `check:env`)

**Interfaces:**

- Consumes: `dist/client` from `build:static`.
- Produces: a Cloudflare Pages config (build `bun lingui compile && bun run build && node scripts/prerender.mjs`, output `dist/client`, env `PUBLIC_SITE_URL`) and a GitHub Pages workflow that builds + prerenders, adds `.nojekyll`, and uploads `dist/client` on push to `main` and manual dispatch.

- [ ] **Step 1: Environment validation and `.env.example`.**

`.env.example` documents every `PUBLIC_*` (site URL, contact email, social URLs, resume URL). `scripts/check-env.mjs` fails the build when `PUBLIC_SITE_URL` is missing or not a full `http(s)` URL. Keep `src/global.d.ts` `ImportMetaEnv` in step.

- [ ] **Step 2: Cloudflare files and GitHub Pages workflow.**

`public/_headers` sets long cache for `/assets/*` and a month for named assets plus security headers. The workflow runs on `main` push and `workflow_dispatch`, with `pages: write`/`id-token: write`, `actions/configure-pages`, `setup-bun`, `build:static`, `upload-pages-artifact` (`path: dist/client`), `deploy-pages`. `public/.nojekyll` is present. No catch-all rewrite.

- [ ] **Step 3: Verify.**

Run: `bun run build:static` (with `PUBLIC_SITE_URL` unset → expect failure from `check:env`; with it set → expect success). Assert `dist/client/.nojekyll` exists and no `index.html` catch-all rewrite is configured.

- [ ] **Step 4: Write `DEPLOY.md` and commit.**

```bash
git add -A
git commit -m "chore: Cloudflare Pages and GitHub Pages deploy"
```

### Task 9: Docs, translation pass and final verification

**Files:**

- Create: `README.md`, `AGENTS.md`
- Modify: `src/locales/en/messages.po`, `src/locales/id/messages.po`, `src/locales/*/messages.ts`, `public/llms.txt`

**Interfaces:**

- Consumes: all prior tasks.
- Produces: a repository an agent can navigate (README, AGENTS), a compiled ID catalog, and a green full verification.

- [ ] **Step 1: Extract, fill and compile catalogs.**

Run: `bun lingui extract`, fill every new ID entry in `src/locales/id/messages.po`, then `bun lingui compile`.

- [ ] **Step 2: Write README and AGENTS.**

README: what the site is, stack, commands, deploy. AGENTS: the Global Constraints as repo rules, and the route table.

- [ ] **Step 3: Full verification.**

Run: `bun run generate-routes && bun lingui compile && bun run typecheck && bun run lint:check && bun run test && bun run build:static`
Expected: all PASS. Assert: every public route has a file under `dist/client`; no canonical in `__root.tsx`; `dist/client/index.html` canonical is `https://hisyam.net/`; toggling language shows Indonesian text (build-time spot check of the ID catalog).

- [ ] **Step 4: Commit.**

```bash
git add -A
git commit -m "docs: README, AGENTS, translated catalogs, final verification"
```

---

## Self-Review

- **Spec coverage:** wipe (T1) · stack/shell (T1–T2) · identity & content model (T3) · visual identity via mockups (T4) · routes `/`,`/projects`,`/about`,`/contact`,`/privacy`,`/credits`,`404` (T5–T7) · SEO/JSON-LD/sitemap/404 (T7) · Cloudflare + GitHub Pages, `.env.example`, Deno retired (T8) · bilingual catalogs, docs (T9). Anti-goals: no game content, no old copy, no dead pages — enforced by T1 (delete) and T8 (no catch-all/soft 404).
- **Type consistency:** `pageHead`/`PageSeo`, `PROJECTS`/`Project`, `SOCIALS`/`Social`, `SITE_URL`, `SectionHeading`, `ProjectCard` are used with the same names and shapes across tasks.
- **Review Focus:** each of the five lines names its owning task's test or assertion (T7×2, T8×2, T9×1).
- **Proportion:** tasks state interfaces, tests and checks; bodies are left to the implementer.

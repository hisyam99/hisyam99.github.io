# Deploy — hisyam.net

Static site. No server, no secrets, no runtime environment. The deploy artifact is the **contents** of `dist/client`
after build + prerender, served as plain files.

## Build

```bash
bun install
bun lingui compile
bun run typecheck
bun run build          # check:env + rsbuild build
node scripts/prerender.mjs   # or: bun run build:static, which runs both
```

`bun run build` emits client assets (`dist/client/assets`) plus a server bundle (`dist/server`, build-time only —
never uploaded). `node scripts/prerender.mjs` renders `/`, `/projects`, `/about`, `/contact`, `/privacy` and
`/credits` through the server bundle into static HTML inside `dist/client`, and writes `sitemap.xml` and `404.html`.
Re-run it after every build; `bun run build:static` chains the two for you.

## Environment

Every variable is `PUBLIC_*` and is **inlined at build time**; nothing is read at deploy time, so a change needs a new
build. `scripts/check-env.mjs` runs before `bun run build` and stops it when one is missing or unusable. `.env.example`
documents the list and `.env` (gitignored) is the local copy.

| Variable          | Value                | What it does                                                                                |
| ----------------- | -------------------- | ------------------------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL` | `https://hisyam.net` | The canonical origin behind canonical links, Open Graph tags and sitemap entries. Required. |

## Cloudflare Pages

| Setting              | Value                                                               |
| -------------------- | ------------------------------------------------------------------- |
| Production branch    | `main`                                                              |
| Build command        | `bun lingui compile && bun run build && node scripts/prerender.mjs` |
| Build output         | `dist/client`                                                       |
| Environment variable | `PUBLIC_SITE_URL=https://hisyam.net`                                |

Set the variable for both Production and Preview, then redeploy.

Two files in `public/` carry the host config, and both land in `dist/client`:

- `_headers` — the cache lifetimes. Hashed files under `/assets/` are content-addressed, so a year and `immutable`;
  the named files in `public/` (images, fonts, icons) get a month. Without this file Cloudflare serves the assets with
  its own 4-hour default. The same file sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` and
  `Referrer-Policy: strict-origin-when-cross-origin` on everything.
- `404.html` — written by the prerenderer, so an unmatched path is a real 404 (see below).

Cloudflare Pages reads `_headers` and `_redirects`. There is deliberately **no `_redirects`**: see "Routing and the
404".

Dashboard settings worth knowing:

- **Caching → Configuration → Browser Cache TTL**: set it to _Respect Existing Headers_, otherwise a value here
  overrides the `Cache-Control` from `_headers` (the hashed assets then report 4 hours instead of the year asked for).
- **Scrape Shield → Email Address Obfuscation: off** and **Web Analytics: off**. Both inject a third-party script and
  neither is needed; the addresses are already plain `mailto:` links.
- **SSL/TLS → Edge Certificates → HSTS**: enable it. Nothing in the repo can set it for the apex domain.

## GitHub Pages

`.github/workflows/deploy-pages.yml` builds and publishes the same artifact on every push to `main` (and on manual
`workflow_dispatch`): checkout, `configure-pages`, `setup-bun`, `bun install`, `bun lingui compile && bun run build:static`,
`upload-pages-artifact` from `dist/client`, then `deploy-pages`.

Enable it once per repository:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. Push to `main` (or run the workflow manually). The `PUBLIC_SITE_URL` for the build is set in the workflow.
3. **Settings → Pages → Custom domain**: add `hisyam.net` and follow the DNS instructions.

The workflow writes no `_headers` equivalent and needs none: GitHub Pages serves the files as they are and uses
`404.html` for an unmatched path.

## Routing and the 404

Every route is a real file, so **no host needs an SPA fallback**: `/about` is `about/index.html`, and a path that
matches nothing must answer 404. Do not add a catch-all rewrite to `index.html` in `_redirects` — that answers every
junk URL with the home page under a 200, which Google reports as a soft 404 and which lets unlimited duplicate URLs
into the index. `scripts/prerender.mjs` writes `404.html` from the router's not-found page, with `noindex`, and both
Cloudflare Pages and GitHub Pages serve it with a 404 status.

Because the site is prerendered to static files, **no SPA fallback and no TanStack Start server are needed on either
host**. The server bundle exists only at build time, for the prerenderer.

## Search engines

The build already emits everything a crawler needs: one canonical per page, one `<h1>` per page, JSON-LD (`Person`,
`Organization`, `WebSite`, the page node, a `BreadcrumbList` and an `ItemList` on `/projects`), `robots.txt` and
`sitemap.xml` with `lastmod`. The only manual step is in [Google Search Console](https://search.google.com/search-console):
add `hisyam.net` (a Domain property, verified by DNS TXT) and submit `https://hisyam.net/sitemap.xml`.

## Files in `public/`

These ship to the deploy root as they are: `_headers`, `robots.txt`, `sitemap.xml` (written by the prerenderer),
`manifest.json`, `llms.txt`, `.nojekyll` (so GitHub Pages does not run Jekyll) and `404.html`.

## Any other static host

Upload the **contents** of `dist/client/` (not the folder itself), preserving paths:

- `/` ← `index.html`, `/about` ← `about/index.html`, and so on for `projects`, `contact`, `privacy`, `credits`
- `/assets/*`, `/robots.txt`, `/sitemap.xml`, `/manifest.json`, `/llms.txt`, `/404.html` as they are

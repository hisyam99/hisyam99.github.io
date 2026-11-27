// Build-time prerenderer: renders each route through the production server bundle and saves static HTML into
// dist/client. Run AFTER `bun run build`: `node scripts/prerender.mjs`.
// The output (dist/client) is then deployable as pure static files.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

process.env.TSS_PRERENDERING = 'true'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'dist', 'client')

const siteUrl = process.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'

const { default: handler } = await import('../dist/server/index.js')

const routes = ['/', '/projects', '/about', '/contact', '/privacy', '/credits']

// The server bundle's asset manifest can leak server-only stylesheet links (e.g. dist/server styles) into the HTML.
// Those files are never deployed, so the links would 404 — and the extra <link> nodes also break client hydration,
// which renders only client assets. Strip any stylesheet link whose target is not in dist/client.
function stripServerStyles(html) {
  return html.replace(
    /<link rel="stylesheet" href="([^"]+)"[^>]*>/g,
    (tag, href) => {
      const file = href.startsWith('/')
        ? join(outDir, href.slice(1).split('?')[0])
        : null
      return file != null && existsSync(file) ? tag : ''
    },
  )
}

for (const path of routes) {
  const res = await handler.fetch(new Request(`${siteUrl}${path}`))
  if (!res.ok) {
    throw new Error(`prerender ${path}: HTTP ${res.status}`)
  }
  const html = stripServerStyles(await res.text())
  const file =
    path === '/'
      ? join(outDir, 'index.html')
      : join(outDir, path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  console.log(`prerendered ${path} -> ${file} (${html.length} bytes)`)
}

// A real 404 page. Without it a host answers every unknown URL with the home page under a 200, which Google reports
// as a soft 404 and which lets an endless supply of junk paths into the index. Cloudflare Pages serves /404.html with
// a 404 status for anything unmatched; the meta tag is a guard for a host that serves it as a 200 instead.
const notFoundRes = await handler.fetch(new Request(`${siteUrl}/_not-found`))
if (notFoundRes.status !== 404) {
  throw new Error(
    `prerender 404: expected status 404, got ${notFoundRes.status}`,
  )
}
const notFoundHtml = stripServerStyles(await notFoundRes.text()).replace(
  '</head>',
  '  <meta name="robots" content="noindex"/>\n</head>',
)
writeFileSync(join(outDir, '404.html'), notFoundHtml)
console.log(
  `prerendered 404 -> ${join(outDir, '404.html')} (${notFoundHtml.length} bytes)`,
)

// A sitemap for a five-page static site costs nothing and saves the crawler a guess. `lastmod` is the date the build
// ran, which is the date these pages last changed; crawlers ignore `changefreq` and `priority`, so neither is sent.
const lastmod = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (path) =>
      `  <url><loc>${siteUrl}${path === '/' ? '/' : path}</loc><lastmod>${lastmod}</lastmod></url>`,
  )
  .join('\n')}
</urlset>
`
writeFileSync(join(outDir, 'sitemap.xml'), sitemap)
console.log(`wrote ${join(outDir, 'sitemap.xml')}`)

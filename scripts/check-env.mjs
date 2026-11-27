// Checks the environment before a build.
//
// `PUBLIC_*` variables are inlined into both bundles by `rsbuild build`; nothing reads them at deploy time, so a
// mistake here ships and is only visible on the live site. This is the minimal portfolio check: the canonical site
// URL, when it is set, has to be a full http(s) address. An unset `PUBLIC_SITE_URL` is fine — `src/lib/site.ts`
// falls back to the canonical `https://hisyam.net`.
//
// Runs from `bun run build`, so `bun run build:static` inherits it. `bun run dev` is untouched.

function line(text = '') {
  process.stdout.write(`${text}\n`)
}

/** Prints the reasons and stops the build. `lines` are printed as they are, so they can indent their own detail. */
function fail(lines) {
  line()
  for (const text of lines) line(text)
  line()
  process.exit(1)
}

/** A variable as the site will see it: trimmed, and `''` when it is missing. */
function value(name) {
  return (process.env[name] ?? '').trim()
}

const siteUrl = value('PUBLIC_SITE_URL')

if (siteUrl === '') {
  line(
    '✓ PUBLIC_SITE_URL is not set → the build falls back to https://hisyam.net',
  )
} else if (!isHttpUrl(siteUrl)) {
  fail([
    `  × PUBLIC_SITE_URL is not a usable link: ${JSON.stringify(process.env.PUBLIC_SITE_URL)}`,
    '',
    '    It must be a full http(s) address, for example https://hisyam.net.',
    '    A value without its scheme would render as a relative link and lead nowhere.',
  ])
} else {
  const parsed = new URL(siteUrl)
  line(
    `✓ PUBLIC_SITE_URL → ${parsed.origin}${parsed.pathname === '/' ? '' : parsed.pathname}`,
  )
}

function isHttpUrl(text) {
  let parsed
  try {
    parsed = new URL(text)
  } catch {
    return false
  }

  return parsed.protocol === 'https:' || parsed.protocol === 'http:'
}

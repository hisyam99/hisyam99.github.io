// Checks the environment before a build.
//
// `PUBLIC_*` variables are inlined into both bundles by `rsbuild build`; nothing reads them at deploy time, so a
// mistake here ships and is only visible on the live site. This is the portfolio's whole check: `CHECKS` below lists
// the variables `src/` actually reads, and a build stops when one is missing or cannot be used.
//
// Runs from `bun run build`, so `bun run build:static` inherits it. `bun run dev` is untouched — the dev server falls
// back to the production origin in `src/lib/site.ts`, so a missing variable there is not a mistake.
//
// Keep this list, the reads in `src/`, and the lists in `.env.example` and `src/global.d.ts` in step.

/**
 * Every build-time variable the site reads. `use` is what the value reaches and `example` is a shape that passes.
 * Add a variable here the day `src/` starts reading it, and document it in `.env.example`.
 */
const CHECKS = [
  {
    name: 'PUBLIC_SITE_URL',
    use: 'The canonical origin: canonical links, Open Graph tags and sitemap entries are built from it.',
    example: 'https://hisyam.net',
  },
]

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

/** A URL the site can link to: a full `http(s)` address, not a scheme-less string that renders as a relative link. */
function isHttpUrl(text) {
  let parsed
  try {
    parsed = new URL(text)
  } catch {
    return false
  }

  return parsed.protocol === 'https:' || parsed.protocol === 'http:'
}

const problems = []

for (const { name, use, example } of CHECKS) {
  const raw = value(name)

  if (raw === '') {
    problems.push(
      `  × ${name} is not set.`,
      '',
      `    ${use}`,
      '    The build refuses to run without it: a deploy that ships an unset variable looks successful and',
      '    points its metadata nowhere. Set it where the build runs (DEPLOY.md, "Environment"), then build',
      `    again — the value is inlined at build time, so a change needs a new build:`,
      '',
      `      ${name}="${example}" bun run build:static`,
    )
    continue
  }

  if (!isHttpUrl(raw)) {
    problems.push(
      `  × ${name} is not a usable link: ${JSON.stringify(process.env[name])}`,
      '',
      `    It must be a full http(s) address, for example ${example}.`,
      '    A value without its scheme would render as a relative link and lead nowhere.',
    )
    continue
  }

  const parsed = new URL(raw)
  line(
    `✓ ${name} → ${parsed.origin}${parsed.pathname === '/' ? '' : parsed.pathname}`,
  )
}

if (problems.length > 0) fail(problems)

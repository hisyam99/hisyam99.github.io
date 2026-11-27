import { createFileRoute } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { OWNER_NAME, SITE_URL } from '@/lib/site'

export const Route = createFileRoute('/_public/credits')({
  // Placeholder per-page head. Deliberately plain (not pageHead): Task 7 introduces pageHead() and rewrites every
  // route's head; the canonical self-references this path so it is never missing in the meantime.
  head: () => ({
    meta: [
      { title: 'Credits — Muhammad Hisyam Kamil' },
      {
        name: 'description',
        content:
          'The fonts, icon marks, libraries and build tools this site is built with, and the open-source licences each is released under.',
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/credits` }],
  }),
  component: CreditsPage,
})

/**
 * Every font, mark and library the site ships or is built with, with its licence. The list is the actual set drawn
 * from `package.json` and `src/routes/__root.tsx` — no generic "and friends" padding. Library names and licences are
 * proper nouns and identifiers, rendered as data rather than translated chrome.
 */
type Credit = { name: string; detail?: string; license: string }

const FONTS: readonly Credit[] = [
  {
    name: 'Plus Jakarta Sans (variable)',
    detail: '@fontsource-variable/plus-jakarta-sans · Tokotype',
    license: 'OFL 1.1',
  },
  {
    name: 'Space Grotesk (variable)',
    detail: '@fontsource-variable/space-grotesk · Florian Karsten',
    license: 'OFL 1.1',
  },
  {
    name: 'GitHub and LinkedIn marks',
    detail: 'Simple Icons',
    license: 'CC0 1.0',
  },
]

const RUNTIME: readonly Credit[] = [
  { name: 'React & React DOM', license: 'MIT' },
  { name: 'TanStack Router & TanStack Start', license: 'MIT' },
  { name: 'Tailwind CSS & @tailwindcss/typography', license: 'MIT' },
  { name: 'Lingui (@lingui/core, @lingui/react)', license: 'MIT' },
  { name: 'Lucide (lucide-react)', license: 'ISC' },
  { name: 'class-variance-authority', license: 'Apache-2.0' },
  { name: 'clsx', license: 'MIT' },
  { name: 'tailwind-merge', license: 'MIT' },
]

const TOOLING: readonly Credit[] = [
  { name: 'Rsbuild', license: 'MIT' },
  { name: 'Rsdoctor', license: 'MIT' },
  { name: 'TypeScript', license: 'Apache-2.0' },
  { name: 'Bun', license: 'MIT' },
  { name: 'Rstest', license: 'MIT' },
  { name: '@testing-library/react, happy-dom & jsdom', license: 'MIT' },
  { name: 'Prettier', license: 'MIT' },
  { name: 'Rslint', license: 'MIT' },
]

function CreditList({ items }: Readonly<{ items: readonly Credit[] }>) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-lg border border-frame bg-border sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex flex-col gap-1 bg-card p-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
        >
          <dt className="text-sm text-foreground">
            {item.name}
            {item.detail ? (
              <span className="mt-0.5 block font-mono text-xs text-muted-foreground">
                {item.detail}
              </span>
            ) : null}
          </dt>
          <dd className="shrink-0 font-mono text-xs text-muted-foreground">
            {item.license}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function CreditsPage() {
  return (
    <>
      <section className="border-b border-frame">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
          <SectionHeading
            as="h1"
            eyebrow={<Trans>Colophon</Trans>}
            title={<Trans>Credits</Trans>}
            description={
              <Trans>
                Everything this site is built with, and the open-source licences
                each piece is released under.
              </Trans>
            }
          />
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-5xl flex-col gap-12 px-5 py-16 md:py-24">
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            <Trans>Built and written by</Trans> {OWNER_NAME}.{' '}
            <Trans>
              The site ships no photography, illustration, audio or video, and
              everything else it draws on is listed below.
            </Trans>
          </p>

          <div className="flex flex-col gap-5">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>Fonts and marks</Trans>
            </h2>
            <CreditList items={FONTS} />
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>Runtime libraries</Trans>
            </h2>
            <CreditList items={RUNTIME} />
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>Build, test and tooling</Trans>
            </h2>
            <CreditList items={TOOLING} />
          </div>
        </div>
      </section>
    </>
  )
}

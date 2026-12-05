import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import type { ReactNode } from 'react'

import { GridDissolve, PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { Reveal } from '@/components/portfolio/Reveal'
import { StatementHeading } from '@/components/portfolio/StatementHeading'
import { pageHead } from '@/lib/seo'
import { OWNER_NAME } from '@/lib/site'

export const Route = createFileRoute('/_public/credits')({
  head: ({ match }) =>
    pageHead({
      path: '/credits',
      title: match.context.i18n._(msg`Credits — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`The fonts, icon marks, libraries and build tools this portfolio is built with, and the open-source licence each piece is released under.`,
      ),
      trail: [match.context.i18n._(msg`Legal`)],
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
    name: 'Bricolage Grotesque',
    detail: 'Mathieu Triay · Latin subset from @fontsource-variable',
    license: 'OFL 1.1',
  },
  {
    name: 'Hanken Grotesk',
    detail: 'Alfredo Marco Pradil · Latin subset from @fontsource-variable',
    license: 'OFL 1.1',
  },
  {
    name: 'EB Garamond',
    detail:
      'Georg Duffner, Octavio Pardo · Latin subset from @fontsource-variable',
    license: 'OFL 1.1',
  },
  {
    name: 'JetBrains Mono',
    detail: 'JetBrains · Latin subset from @fontsource-variable',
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
    <dl className="flex flex-col">
      {items.map((item) => (
        <div
          key={item.name}
          className="flex flex-col gap-1 border-t border-border py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
        >
          <dt className="text-body text-foreground">
            {item.name}
            {item.detail ? (
              <span className="mt-0.5 block text-small text-muted-foreground">
                {item.detail}
              </span>
            ) : null}
          </dt>
          <dd className="shrink-0 text-small text-muted-foreground">
            {item.license}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function CreditGroup({
  title,
  items,
}: Readonly<{ title: ReactNode; items: readonly Credit[] }>) {
  return (
    <Reveal className="flex flex-col gap-4">
      <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
        {title}
      </h2>
      <CreditList items={items} />
    </Reveal>
  )
}

function CreditsPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <PlotterGrid />
        <GridDissolve />
        <div className="relative mx-auto flex max-w-3xl flex-col gap-6 px-5 pt-16 pb-24 md:pt-24 md:pb-32">
          <StatementHeading
            className="max-w-[24ch]"
            lead={<Trans>Credits</Trans>}
            aside={<Trans>everything it is built on</Trans>}
            meta={<Trans>fonts · marks · libraries</Trans>}
          />
          <p className="max-w-[54ch] text-lead leading-relaxed text-muted-foreground">
            <Trans>
              Everything this site is built with, and the open-source licences
              each piece is released under.
            </Trans>
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-5xl flex-col gap-12 px-5 py-16 md:py-24">
          <Reveal>
            <p className="max-w-3xl text-body leading-relaxed text-muted-foreground">
              <Trans>Built and written by</Trans> {OWNER_NAME}.{' '}
              <Trans>
                The imagery is screenshots of Aduan Boyolali, SI-DIFA, Neomi and
                the I-Lab admin panel; everything else the site draws on is
                listed below.
              </Trans>
            </p>
          </Reveal>

          <CreditGroup title={<Trans>Fonts and marks</Trans>} items={FONTS} />
          <CreditGroup
            title={<Trans>Runtime libraries</Trans>}
            items={RUNTIME}
          />
          <CreditGroup
            title={<Trans>Build, test and tooling</Trans>}
            items={TOOLING}
          />
        </div>
      </section>
    </>
  )
}

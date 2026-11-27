import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { ExperienceSection } from '@/components/portfolio/ExperienceSection'
import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { StackSection } from '@/components/portfolio/StackSection'
import { ABOUT, EDUCATION, ORGANIZATIONS, PUBLICATIONS } from '@/lib/profile'
import { pageHead } from '@/lib/seo'
import { OWNER_NAME, ROLE } from '@/lib/site'

export const Route = createFileRoute('/_public/about')({
  head: ({ match }) =>
    pageHead({
      path: '/about',
      title: match.context.i18n._(msg`About — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`The story, experience, education, publications and skills of Muhammad Hisyam Kamil — how he takes products from an empty repository to production.`,
      ),
    }),
  component: AboutPage,
})

/**
 * The full about: the CV summary, an authored story, then experience, education, organizations, publications and
 * skills from the content model. `ExperienceSection` and `StackSection` are reused from the home page rather than
 * re-rendered, so the model has one presentation. Owner copy from `profile.ts` renders as English data; only the
 * section chrome is translated.
 */
export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-frame">
        <PlotterGrid />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:py-24">
          <SectionOpener as="h1" title={OWNER_NAME} />

          <div className="flex flex-col gap-5">
            <p className="text-small text-muted-foreground">{ROLE}</p>
            {ABOUT.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-[62ch] text-body leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:py-24">
          <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
            <Trans>Story</Trans>
          </h2>
          <p className="max-w-[62ch] text-body leading-relaxed text-muted-foreground">
            <Trans>
              I like the whole path of a product: shaping the interface,
              modelling the data and getting it to production. Most of my work
              is TypeScript and Go, and I care as much about how it feels to use
              as about how it holds up under real traffic.
            </Trans>
          </p>
          <p className="max-w-[62ch] text-body leading-relaxed text-muted-foreground">
            <Trans>
              I write for the people who come after me — accessible markup,
              internationalisation and a fast first paint are part of the
              definition of done, not a later clean-up. Building and running my
              own products keeps that feedback loop honest.
            </Trans>
          </p>
        </div>
      </section>

      <ExperienceSection />

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener title={<Trans>Where I studied</Trans>} />

          <ul className="flex flex-col">
            {EDUCATION.map((entry) => (
              <li
                key={`${entry.school}-${entry.period}`}
                className="grid gap-2 border-t border-border py-6 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] md:gap-10"
              >
                <div className="flex flex-col gap-1">
                  <p className="text-small text-muted-foreground">
                    {entry.period}
                  </p>
                  <h3 className="font-display text-h3 leading-[1.02] tracking-[-0.03em] text-foreground">
                    {entry.school}
                  </h3>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="text-body text-muted-foreground">
                    {entry.program}
                  </p>
                  <p className="text-small text-muted-foreground">
                    {entry.place}
                  </p>
                  {entry.notes?.length ? (
                    <ul className="flex flex-col gap-1.5 text-small text-muted-foreground">
                      {entry.notes.map((note) => (
                        <li key={note} className="flex gap-2">
                          <span aria-hidden="true">—</span>
                          {note}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener title={<Trans>Organizations</Trans>} />

          <ul className="flex flex-col">
            {ORGANIZATIONS.map((entry) => (
              <li
                key={`${entry.name}-${entry.period}`}
                className="grid gap-2 border-t border-border py-6 md:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] md:gap-10"
              >
                <p className="text-small text-muted-foreground">
                  {entry.period}
                </p>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-h3 leading-[1.02] tracking-[-0.03em] text-foreground">
                    {entry.name}
                  </h3>
                  <p className="text-body text-muted-foreground">
                    {entry.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener title={<Trans>Publications</Trans>} />

          <ul className="flex flex-col">
            {PUBLICATIONS.map((publication) => (
              <li
                key={publication.doi}
                className="flex flex-col gap-3 border-t border-border py-8"
              >
                <h3 className="max-w-[60ch] font-display text-h3 leading-[1.05] tracking-[-0.03em] text-foreground">
                  {publication.title}
                </h3>
                <p className="text-small text-muted-foreground">
                  {publication.venue}
                </p>
                <p className="font-mono text-mono text-muted-foreground">
                  {publication.meta}
                </p>
                <p className="text-small text-muted-foreground">
                  {publication.authors}
                </p>
                <p className="max-w-[66ch] text-body leading-relaxed text-muted-foreground">
                  {publication.summary}
                </p>
                <a
                  href={publication.doi}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex w-fit max-w-full items-center gap-1.5 font-mono text-mono break-all text-foreground hover:text-muted-foreground"
                >
                  {publication.doi}
                  <ArrowUpRight
                    className="size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StackSection />
    </>
  )
}

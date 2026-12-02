import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { ExperienceSection } from '@/components/portfolio/ExperienceSection'
import { GridDissolve, PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { StackSection } from '@/components/portfolio/StackSection'
import { StatementHeading } from '@/components/portfolio/StatementHeading'
import { ABOUT, EDUCATION, ORGANIZATIONS, PUBLICATIONS } from '@/lib/profile'
import { pageHead } from '@/lib/seo'
import { LOCATION } from '@/lib/site'

export const Route = createFileRoute('/_public/about')({
  head: ({ match }) =>
    pageHead({
      path: '/about',
      title: match.context.i18n._(msg`About — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`The story, experience, education, publications and skills of Muhammad Hisyam Kamil — a software engineer across web, mobile, iOS and AI.`,
      ),
    }),
  component: AboutPage,
})

/** The city alone, for the opening statement: `LOCATION` reads "Central Jakarta, Indonesia". */
const CITY = LOCATION.split(',')[0].trim()

/**
 * The full about. It opens on the mixed-font statement — sans, serif italic, mono — rather than repeating the owner's
 * name as the page title: the home hero already states it, so this `<h1>` says where the work happens. The CV summary
 * follows as the Story, then experience, education, organizations, publications and skills from the content model.
 * `ExperienceSection` and `StackSection` are reused from the home page rather than re-rendered, so the model has one
 * presentation. Owner copy from `profile.ts` renders as English data; only the section chrome is translated.
 */
export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <PlotterGrid />
        <GridDissolve />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 pt-16 pb-24 md:pt-24 md:pb-32">
          <StatementHeading
            className="max-w-[26ch]"
            lead={<Trans>Software engineer</Trans>}
            aside={
              <>
                <Trans>based in</Trans> {CITY}
              </>
            }
            meta={<Trans>web · mobile · iOS · AI</Trans>}
          />
          <p className="max-w-[54ch] text-lead leading-relaxed text-muted-foreground">
            <Trans>
              The long version: the story, the places I have worked and studied,
              and what I build with.
            </Trans>
          </p>
        </div>
      </section>

      <section className="tone-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:py-24">
          <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
            <Trans>Story</Trans>
          </h2>
          {ABOUT.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 80}>
              <p className="max-w-[62ch] text-body leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <ExperienceSection />

      <section className="tone-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener title={<Trans>Where I studied</Trans>} />

          <ul className="flex flex-col">
            {EDUCATION.map((entry) => (
              <li key={`${entry.school}-${entry.period}`}>
                <Reveal className="border-t border-border py-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <h3 className="font-display text-h3 leading-[1.05] tracking-[-0.03em] text-foreground">
                      {entry.school}
                    </h3>
                    <time className="tabular shrink-0 text-small text-muted-foreground sm:text-right">
                      {entry.period}
                    </time>
                  </div>
                  <p className="mt-2 text-body text-foreground">
                    {entry.program}
                  </p>
                  <p className="mt-1 text-small text-muted-foreground">
                    {entry.place}
                  </p>
                  {entry.notes?.length ? (
                    <ul className="mt-4 flex flex-col gap-2 text-small text-muted-foreground">
                      {entry.notes.map((note) => (
                        <li key={note} className="flex max-w-[72ch] gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55em] size-1.5 shrink-0 rounded-full border border-frame"
                          />
                          {note}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tone-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener title={<Trans>Organizations</Trans>} />

          <ul className="flex flex-col">
            {ORGANIZATIONS.map((entry) => (
              <li key={`${entry.name}-${entry.period}`}>
                <Reveal className="border-t border-border py-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <h3 className="font-display text-h3 leading-[1.05] tracking-[-0.03em] text-foreground">
                      {entry.name}
                    </h3>
                    <time className="tabular shrink-0 text-small text-muted-foreground sm:text-right">
                      {entry.period}
                    </time>
                  </div>
                  <p className="mt-2 text-body text-foreground">{entry.role}</p>
                  {entry.summary ? (
                    <p className="mt-2 max-w-[62ch] text-small leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>
                  ) : null}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tone-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener title={<Trans>Publications</Trans>} />

          <ul className="flex flex-col">
            {PUBLICATIONS.map((publication) => (
              <li key={publication.doi}>
                <Reveal className="flex flex-col gap-3 border-t border-border py-8">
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
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StackSection tone="surface" />
    </>
  )
}

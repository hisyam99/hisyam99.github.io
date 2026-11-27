import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'

import { ExperienceSection } from '@/components/portfolio/ExperienceSection'
import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { StackSection } from '@/components/portfolio/StackSection'
import { EDUCATION } from '@/lib/profile'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/about')({
  head: ({ match }) =>
    pageHead({
      path: '/about',
      title: match.context.i18n._(msg`About — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`The story, experience, education and skills of Muhammad Hisyam Kamil — how he takes products from an empty repository to production.`,
      ),
    }),
  component: AboutPage,
})

/**
 * The full about: an authored story, then the experience timeline and the skills from the content model. The
 * `ExperienceSection` and `StackSection` are reused verbatim from the home page rather than re-rendered here, so the
 * model has one presentation. Education is the one small section authored in this file.
 */
export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-frame">
        <PlotterGrid />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionOpener
            as="h1"
            title={<Trans>Muhammad Hisyam Kamil</Trans>}
            description={
              <Trans>
                A software engineer who works across the whole product, from the
                interface down to the infrastructure behind it.
              </Trans>
            }
          />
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
                <p className="text-body text-muted-foreground">
                  {entry.program}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StackSection />
    </>
  )
}

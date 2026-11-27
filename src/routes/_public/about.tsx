import { createFileRoute } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

import { Experience } from '@/components/portfolio/Experience'
import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { TechStack } from '@/components/portfolio/TechStack'
import { EDUCATION } from '@/lib/profile'
import { SITE_URL } from '@/lib/site'

export const Route = createFileRoute('/_public/about')({
  // Placeholder per-page head. Deliberately plain (not pageHead): Task 7 introduces pageHead() and rewrites every
  // route's head; the canonical self-references this path so it is never missing in the meantime.
  head: () => ({
    meta: [
      { title: 'About — Muhammad Hisyam Kamil' },
      {
        name: 'description',
        content:
          'My story, the experience timeline, education and the skills I use — how I take products from an empty repository to production.',
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/about` }],
  }),
  component: AboutPage,
})

/**
 * The full about: an authored story, then the experience timeline and the skills from the content model. The
 * `Experience` and `TechStack` sections are reused verbatim from the home page rather than re-rendered here, so the
 * model has one presentation. Education is the one small section authored in this file.
 */
export function AboutPage() {
  return (
    <>
      <section className="border-b border-frame">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
          <SectionHeading
            as="h1"
            eyebrow={<Trans>About</Trans>}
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
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-16 md:py-24">
          <h2 className="font-display text-3xl leading-tight text-foreground md:text-4xl">
            <Trans>Story</Trans>
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            <Trans>
              I like the whole path of a product: shaping the interface,
              modelling the data and getting it to production. Most of my work
              is TypeScript and Go, and I care as much about how it feels to use
              as about how it holds up under real traffic.
            </Trans>
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            <Trans>
              I write for the people who come after me — accessible markup,
              internationalisation and a fast first paint are part of the
              definition of done, not a later clean-up. Building and running my
              own products keeps that feedback loop honest.
            </Trans>
          </p>
        </div>
      </section>

      <Experience />

      <section className="border-b border-border">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionHeading
            eyebrow={<Trans>Education</Trans>}
            title={<Trans>Where I studied</Trans>}
          />

          <ul className="flex flex-col">
            {EDUCATION.map((entry) => (
              <li
                key={`${entry.school}-${entry.period}`}
                className="grid gap-2 border-t border-border py-6 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-10"
              >
                <div className="flex flex-col gap-1">
                  <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
                    {entry.period}
                  </p>
                  <h3 className="font-display text-lg text-foreground">
                    {entry.school}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">{entry.program}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TechStack />
    </>
  )
}

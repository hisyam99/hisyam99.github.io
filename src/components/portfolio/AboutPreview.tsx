import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowRight } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { ABOUT, EXPERIENCE, SKILLS } from '@/lib/profile'
import { ROLE } from '@/lib/site'

const FOCUS = SKILLS.map((skill) => skill.group).join(' · ')
const CURRENT = EXPERIENCE[0]

/**
 * A short "about" that points at the full story: the opening paragraph of `ABOUT` (owner copy, rendered as data)
 * plus three plain data pairs read from the content model (role, the skill groups and what is being built now). No
 * label, no cards — just the statement and the facts, which sit as plain text under a hairline.
 */
export function AboutPreview() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <PlotterGrid />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
        <SectionOpener
          title={<Trans>How I work</Trans>}
          description={ABOUT[0]}
        />

        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-3">
          <div className="flex flex-col gap-2 border-t border-frame pt-4">
            <dt className="text-small text-muted-foreground">
              <Trans>Role</Trans>
            </dt>
            <dd className="text-body text-foreground">{ROLE}</dd>
          </div>
          <div className="flex flex-col gap-2 border-t border-frame pt-4">
            <dt className="text-small text-muted-foreground">
              <Trans>Focus</Trans>
            </dt>
            <dd className="text-body text-foreground">{FOCUS}</dd>
          </div>
          <div className="flex flex-col gap-2 border-t border-frame pt-4">
            <dt className="text-small text-muted-foreground">
              <Trans>Now</Trans>
            </dt>
            <dd className="text-body text-foreground">
              {CURRENT ? CURRENT.org : null}
            </dd>
          </div>
        </dl>

        <p>
          <Link
            to="/about"
            className="group inline-flex items-center gap-1 text-small text-muted-foreground hover:text-foreground"
          >
            <Trans>More about me</Trans>
            <ArrowRight
              className="size-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </p>
      </div>
    </section>
  )
}

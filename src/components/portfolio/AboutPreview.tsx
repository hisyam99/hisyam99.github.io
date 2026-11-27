import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { EXPERIENCE, SKILLS } from '@/lib/profile'
import { ROLE } from '@/lib/site'

const FOCUS = SKILLS.map((skill) => skill.group).join(' · ')
const CURRENT = EXPERIENCE[0]

/**
 * A short "about" that points at the full story: an authored lede plus three facts read from the content model
 * (role, the skill groups and what is currently being built).
 */
export function AboutPreview() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-16 md:py-24">
        <SectionHeading
          eyebrow={<Trans>About</Trans>}
          title={<Trans>How I work</Trans>}
          description={
            <Trans>
              I take products from an empty repository to production, treating
              accessibility, internationalisation and performance as first-class
              from the first commit.
            </Trans>
          }
        />

        <dl className="grid gap-6 sm:grid-cols-3">
          <div className="flex flex-col gap-1 border-t border-frame pt-4">
            <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
              <Trans>Role</Trans>
            </dt>
            <dd className="text-sm text-foreground">{ROLE}</dd>
          </div>
          <div className="flex flex-col gap-1 border-t border-frame pt-4">
            <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
              <Trans>Focus</Trans>
            </dt>
            <dd className="text-sm text-foreground">{FOCUS}</dd>
          </div>
          <div className="flex flex-col gap-1 border-t border-frame pt-4">
            <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
              <Trans>Currently building</Trans>
            </dt>
            <dd className="text-sm text-foreground">
              {CURRENT ? CURRENT.org : null}
            </dd>
          </div>
        </dl>

        <p>
          <Link
            to="/about"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Trans>More about me</Trans> <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  )
}

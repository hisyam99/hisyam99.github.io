import type { CSSProperties } from 'react'
import { Trans } from '@lingui/react/macro'

import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { SKILLS } from '@/lib/profile'

/** Every tool and framework (not the competencies or soft skills), de-duplicated, for the scrolling band. */
const TOOLS = Array.from(
  new Set(
    SKILLS.filter((skill) => skill.tools).flatMap((skill) => skill.items),
  ),
)

function MarqueeGroup() {
  return (
    <div className="marquee__group">
      {TOOLS.map((tool) => (
        <span
          key={tool}
          className="flex items-center gap-6 px-6 py-5 font-display text-h3 tracking-[-0.02em] whitespace-nowrap"
        >
          {tool}
          <span className="opacity-40" aria-hidden="true">
            ·
          </span>
        </span>
      ))}
    </div>
  )
}

/**
 * The toolbox: a small opener, the inverted scrolling band of tool names — run full-bleed so it reads as a real
 * tonal beat against the paper — then the groups as plain text. The band is decorative (its contents are already
 * stated in the grouped list below), so it is hidden from assistive tech and the duplicated half that makes the loop
 * seamless is not read twice.
 */
export function StackSection({
  tone = 'paper',
}: Readonly<{ tone?: 'paper' | 'surface' }>) {
  return (
    <section className={tone === 'surface' ? 'tone-surface' : 'tone-paper'}>
      <div className="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
        <SectionOpener
          title={<Trans>Tech stack</Trans>}
          description={
            <Trans>
              What I work with, from the interface down to the server it is
              deployed on.
            </Trans>
          }
        />
      </div>

      <div className="marquee mt-12 border-y border-frame" aria-hidden="true">
        <div
          className="marquee__track"
          style={
            { '--marquee-duration': `${TOOLS.length * 3}s` } as CSSProperties
          }
        >
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-12 pb-16 md:pb-24">
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {SKILLS.map((skill) => (
            <div
              key={skill.group}
              className="flex flex-col gap-2 border-t border-frame pt-4"
            >
              <dt className="text-small text-muted-foreground">
                {skill.group}
              </dt>
              <dd className="text-body text-foreground">
                {skill.items.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

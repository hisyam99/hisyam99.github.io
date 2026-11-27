import { Trans } from '@lingui/react/macro'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { SKILLS } from '@/lib/profile'

/** Every tool, de-duplicated (a tool like Go appears in two groups). */
const TOOLS = Array.from(new Set(SKILLS.flatMap((skill) => skill.items)))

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
 * contrast beat against the paper — then the groups as plain text. The band is decorative (its contents are already
 * stated in the grouped list below), so it is hidden from assistive tech and the duplicated half that makes the loop
 * seamless is not read twice.
 */
export function StackSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <PlotterGrid />
      <div className="relative mx-auto max-w-6xl px-5 pt-16 md:pt-24">
        <SectionOpener
          title={<Trans>Tech stack</Trans>}
          description={
            <Trans>
              The tools I reach for across the stack, from the interface down to
              the data.
            </Trans>
          }
        />
      </div>

      <div
        className="marquee relative mt-12 border-y border-frame"
        aria-hidden="true"
      >
        <div className="marquee__track">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-16 md:pb-24">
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

import { Trans } from '@lingui/react/macro'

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
          className="flex items-center gap-5 px-5 py-4 font-display text-h3 whitespace-nowrap"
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
 * The toolbox: a small opener, the inverted scrolling band of tool names, then the groups as plain text. The band is
 * decorative (its contents are already stated in the grouped list below), so it is hidden from assistive tech and the
 * duplicated half that makes the loop seamless is not read twice.
 */
export function StackSection() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-16 md:py-24">
        <SectionOpener
          title={<Trans>Tech stack</Trans>}
          description={
            <Trans>
              The tools I reach for across the stack, from the interface down to
              the data.
            </Trans>
          }
        />

        <div className="marquee border-y border-frame" aria-hidden="true">
          <div className="marquee__track">
            <MarqueeGroup />
            <MarqueeGroup />
          </div>
        </div>

        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {SKILLS.map((skill) => (
            <div
              key={skill.group}
              className="flex flex-col gap-2 border-t border-frame pt-4"
            >
              <dt className="font-mono text-mono text-muted-foreground">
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

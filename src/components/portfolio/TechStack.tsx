import { Trans } from '@lingui/react/macro'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { SKILLS } from '@/lib/profile'

/**
 * The toolbox, grouped as in the content model. Hairline separators are drawn with a one-pixel grid gap over a
 * border-coloured background, so the cells keep crisp `border-frame` framing without per-cell borders.
 */
export function TechStack() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-16 md:py-24">
        <SectionHeading
          eyebrow={<Trans>Toolbox</Trans>}
          title={<Trans>Tech stack</Trans>}
          description={
            <Trans>
              The tools I reach for across the stack, from the interface down to
              the data.
            </Trans>
          }
        />

        <dl className="grid gap-px overflow-hidden rounded-lg border border-frame bg-border sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((skill) => (
            <div key={skill.group} className="flex flex-col gap-3 bg-card p-5">
              <dt className="font-display text-sm text-foreground">
                {skill.group}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-sm border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

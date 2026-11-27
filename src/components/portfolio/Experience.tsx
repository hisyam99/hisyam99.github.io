import { Trans } from '@lingui/react/macro'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { EXPERIENCE } from '@/lib/profile'

/**
 * The experience timeline as an editorial table: period, organisation and role in the left column, the summary and
 * highlights in the right. Every row is a real entry from the content model.
 */
export function Experience() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-16 md:py-24">
        <SectionHeading
          eyebrow={<Trans>Track record</Trans>}
          title={<Trans>Experience</Trans>}
          description={
            <Trans>Where I have built, shipped and operated software.</Trans>
          }
        />

        <ol className="flex flex-col">
          {EXPERIENCE.map((entry) => (
            <li
              key={`${entry.org}-${entry.period}`}
              className="grid gap-4 border-t border-border py-8 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-10"
            >
              <div className="flex flex-col gap-1">
                <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
                  {entry.period}
                </p>
                <h3 className="font-display text-lg text-foreground">
                  {entry.org}
                </h3>
                <p className="text-sm text-muted-foreground">{entry.role}</p>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-foreground">
                  {entry.summary}
                </p>
                <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span aria-hidden="true">—</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

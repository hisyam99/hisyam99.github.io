import { Trans } from '@lingui/react/macro'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { EXPERIENCE } from '@/lib/profile'

/**
 * The experience timeline as a numbered sequence — numbers are legitimate here because the entries are a real
 * chronological order, not decoration. The index is a display figure in its own margin; the period and role are plain
 * small text rather than mono labels.
 */
export function ExperienceSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <PlotterGrid />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:py-24">
        <SectionOpener
          title={<Trans>Experience</Trans>}
          description={
            <Trans>Where I have built, shipped and operated software.</Trans>
          }
        />

        <ol className="flex flex-col">
          {EXPERIENCE.map((entry, index) => (
            <li
              key={`${entry.org}-${entry.period}`}
              className="border-t border-border"
            >
              <Reveal className="grid gap-4 py-9 md:grid-cols-[4rem_minmax(0,1fr)] md:gap-8">
                <div className="flex items-baseline gap-4 md:flex-col md:gap-2">
                  <span className="font-display text-h2 leading-none tabular-nums text-muted-foreground">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-small text-muted-foreground">
                    {entry.period}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-h3 leading-[1.02] tracking-[-0.03em] text-foreground">
                    {entry.org}
                  </h3>
                  <p className="text-small text-muted-foreground">
                    {entry.role}
                  </p>
                  <p className="max-w-[56ch] text-body leading-relaxed text-foreground">
                    {entry.summary}
                  </p>
                  <ul className="flex flex-col gap-1.5 text-small text-muted-foreground">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span aria-hidden="true">—</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

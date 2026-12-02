import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowRight } from 'lucide-react'

import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { EXPERIENCE, type Experience } from '@/lib/profile'

function Entry({
  entry,
  current,
  compact,
}: Readonly<{ entry: Experience; current: boolean; compact: boolean }>) {
  const line = compact ? (entry.brief ?? entry.summary) : entry.summary

  return (
    <li className="grid grid-cols-[1.375rem_minmax(0,1fr)] gap-x-5 md:gap-x-8">
      <span
        aria-hidden="true"
        className="timeline__node mt-[0.3rem]"
        data-current={current}
      />

      <Reveal className="flex flex-col gap-2 pb-12 md:pb-14">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h3 className="font-display text-h3 leading-[1.05] tracking-[-0.03em] text-foreground">
            {entry.org}
          </h3>
          <time className="tabular shrink-0 text-small whitespace-nowrap text-muted-foreground">
            {entry.period}
          </time>
        </div>
        <p className="text-small text-foreground">
          {entry.role}
          <span className="text-muted-foreground">
            {' '}
            · {entry.place}
            {entry.via ? (
              <>
                {' '}
                · <Trans>via</Trans> {entry.via}
              </>
            ) : null}
          </span>
        </p>
        {line ? (
          <p className="mt-1 max-w-[60ch] text-body leading-relaxed text-muted-foreground">
            {line}
          </p>
        ) : null}
        {compact ? null : (
          <>
            <ul className="mt-2 flex max-w-[72ch] flex-col gap-2 text-small leading-relaxed text-muted-foreground">
              {entry.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.55em] size-1.5 shrink-0 rounded-full border border-frame"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
            {entry.stack?.length ? (
              <p className="mt-2 font-mono text-mono leading-relaxed text-muted-foreground">
                {entry.stack.join(' · ')}
              </p>
            ) : null}
          </>
        )}
      </Reveal>
    </li>
  )
}

/**
 * Experience as a rail of circles: a hairline running through one hollow node per role, the most recent one filled.
 * The nodes replace an index — the order is chronological and the dates sit beside each title. `compact` is the home
 * page's version (titles, roles and one line each, plus a way to the full story); the about page shows the highlights
 * and the stack too.
 */
export function ExperienceSection({
  compact = false,
}: Readonly<{ compact?: boolean }>) {
  return (
    <section className="tone-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:py-24">
        <SectionOpener
          title={<Trans>Experience</Trans>}
          description={
            <Trans>
              Product teams, a university lab and a security internship — the
              most recent first.
            </Trans>
          }
        />

        <ol className="timeline">
          {EXPERIENCE.map((entry, index) => (
            <Entry
              key={`${entry.org}-${entry.period}`}
              entry={entry}
              current={index === 0}
              compact={compact}
            />
          ))}
        </ol>

        {compact ? (
          <p className="-mt-6 pl-[calc(1.375rem+1.25rem)] md:pl-[calc(1.375rem+2rem)]">
            <Link
              to="/about"
              className="group inline-flex items-center gap-1 text-small text-muted-foreground hover:text-foreground"
            >
              <Trans>Full experience, education and research</Trans>
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </p>
        ) : null}
      </div>
    </section>
  )
}

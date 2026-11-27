import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { PUBLICATIONS } from '@/lib/profile'

const LATEST = PUBLICATIONS[0]

/**
 * One compact line for the most recent paper, on the home page between the about preview and the closing CTA. Owner
 * copy (title, venue, meta) renders as English data; only the "Latest paper" label is translated chrome. The whole
 * line is a link to the DOI so a recruiter can land on the paper in one tap. Renders nothing when no paper exists.
 */
export function LatestPaper() {
  if (!LATEST) return null

  return (
    <section className="relative overflow-hidden border-b border-border">
      <PlotterGrid />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 md:py-12">
        <p className="font-mono text-mono text-muted-foreground">
          <Trans>Latest paper</Trans>
        </p>
        <a
          href={LATEST.doi}
          target="_blank"
          rel="noreferrer noopener"
          className="group flex flex-col gap-1 text-foreground sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
        >
          <span className="max-w-[60ch] font-display text-h3 leading-[1.05] tracking-[-0.03em] decoration-1 underline-offset-[6px] group-hover:underline">
            {LATEST.title}
          </span>
          <span className="inline-flex shrink-0 items-baseline gap-1.5 text-small text-muted-foreground">
            {LATEST.meta}
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </a>
      </div>
    </section>
  )
}

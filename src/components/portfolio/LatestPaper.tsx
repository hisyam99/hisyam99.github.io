import { Trans, useLingui } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { PUBLICATIONS, type Publication } from '@/lib/profile'

const LATEST = PUBLICATIONS[0]

/** The largest circle (100% accuracy) has this radius; every other circle is scaled so its *area* tracks the value. */
const FULL = 96

function radius(percent: number) {
  return FULL * Math.sqrt(percent / 100)
}

/**
 * The paper's headline result as two area-true circles: accuracy on clean X-rays beside accuracy under the attack,
 * each inside a dashed ring that marks 100%. The numbers are printed under the circles, so the figure never relies on
 * reading an area alone.
 */
function ResultFigure({ result }: Readonly<{ result: Publication['result'] }>) {
  const { t } = useLingui()
  const cells = [
    { value: result.clean, label: t`clean X-rays`, filled: true },
    { value: result.attacked, label: result.attack, filled: false },
  ]

  return (
    <figure className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-6 sm:gap-10">
        {cells.map((cell) => (
          <div key={cell.label} className="flex flex-col items-center gap-3">
            <svg
              viewBox="0 0 200 200"
              className="w-full max-w-48 text-foreground"
              aria-hidden="true"
            >
              <circle
                cx={100}
                cy={100}
                r={FULL}
                fill="none"
                stroke="currentColor"
                strokeOpacity={0.45}
                strokeDasharray="2 5"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={100}
                cy={100}
                r={radius(cell.value)}
                fill={cell.filled ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={cell.filled ? 0 : 1.5}
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <p className="flex flex-col items-center gap-0.5 text-center">
              <span className="tabular font-display text-h3 leading-none tracking-[-0.03em] text-foreground">
                {cell.value.toFixed(2)}%
              </span>
              <span className="text-small text-muted-foreground">
                {cell.label}
              </span>
            </p>
          </div>
        ))}
      </div>
      <figcaption className="text-center text-small text-muted-foreground">
        <Trans>
          Classification accuracy. Each circle’s area is its share of the dashed
          100% ring.
        </Trans>
      </figcaption>
    </figure>
  )
}

/**
 * The research section on the home page: the latest paper as a title that links to its DOI, the venue line and a
 * one-paragraph summary, beside the headline result drawn as two circles. Owner copy renders as English data; only the
 * section chrome is translated. Renders nothing when no paper exists.
 */
export function LatestPaper() {
  if (!LATEST) return null

  return (
    <section className="tone-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionOpener title={<Trans>Research</Trans>} />
          <Reveal className="flex flex-col gap-4">
            <h3 className="max-w-[34ch] font-display text-h3 leading-[1.08] tracking-[-0.03em] text-foreground">
              <a
                href={LATEST.doi}
                target="_blank"
                rel="noreferrer noopener"
                className="decoration-1 underline-offset-[6px] hover:underline"
              >
                {LATEST.title}
              </a>
            </h3>
            <p className="flex flex-col gap-1 text-small text-foreground">
              {LATEST.venue}
              <span className="font-mono text-mono text-muted-foreground">
                {LATEST.meta}
              </span>
            </p>
            <p className="max-w-[60ch] text-body leading-relaxed text-muted-foreground">
              {LATEST.summary}
            </p>
            <a
              href={LATEST.doi}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex w-fit items-center gap-1.5 text-small text-foreground underline decoration-frame/40 underline-offset-4 hover:decoration-foreground"
            >
              <Trans>Read the paper</Trans>
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <ResultFigure result={LATEST.result} />
        </Reveal>
      </div>
    </section>
  )
}

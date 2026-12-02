import type { CSSProperties } from 'react'
import { Trans, useLingui } from '@lingui/react/macro'

import { Reveal } from '@/components/portfolio/Reveal'

/**
 * The statement drawn: three overlapping rings for the three layers the sentence names, with a filled point where all
 * three meet. Illustrative (the sentence says the same thing), so it is hidden from assistive tech.
 */
function LayersFigure() {
  const { t } = useLingui()
  const rings = [
    { cx: 150, cy: 118, label: t`interfaces`, lx: 150, ly: 20 },
    { cx: 108, cy: 190, label: t`data`, lx: 64, ly: 296 },
    { cx: 192, cy: 190, label: t`infrastructure`, lx: 236, ly: 296 },
  ]

  return (
    <svg
      viewBox="0 0 300 300"
      aria-hidden="true"
      focusable="false"
      className="rings w-full max-w-sm"
    >
      {rings.map((ring, index) => (
        <circle
          key={ring.label}
          className="rings__ring rings__draw"
          cx={ring.cx}
          cy={ring.cy}
          r={84}
          pathLength={1}
          strokeOpacity={0.75}
          style={{ '--draw-delay': `${index * 0.15}s` } as CSSProperties}
        />
      ))}
      {rings.map((ring) => (
        <text
          key={`label-${ring.label}`}
          className="rings__label"
          x={ring.lx}
          y={ring.ly}
          textAnchor="middle"
        >
          {ring.label}
        </text>
      ))}
      <circle className="rings__node" cx={150} cy={166} r={7} />
    </svg>
  )
}

/**
 * One big statement line between sections: a held beat of display type on the bare paper, no opener and no label,
 * with the three layers it names drawn as overlapping rings beside it on wide screens. It gives the page a second loud
 * moment between the work rows and the stack band. Copy is authored UI prose, so it is translated chrome.
 */
export function Statement() {
  return (
    <section className="tone-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[minmax(0,1fr)_18rem] md:py-24 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <p className="max-w-[20ch] font-display text-h2 leading-[0.98] tracking-[-0.035em] text-balance text-foreground">
          <Trans>
            I work across the stack: interfaces, data and infrastructure.
          </Trans>
        </p>
        <Reveal className="hidden justify-center md:flex">
          <LayersFigure />
        </Reveal>
      </div>
    </section>
  )
}

import { cn } from '@/lib/utils'

/**
 * The graph-paper backdrop. A pure, render-safe field (no state, no JS): one absolutely positioned layer the section
 * paints behind its content. It belongs to the page's bookends only — the opener (the home hero and each page's first
 * section, paired with `GridDissolve`) and the closing ink band (`invert`, drawn in paper) — while the content
 * sections between them sit on plain paper. `className` carries the section-specific placement.
 */
export function PlotterGrid({
  className,
  invert = false,
}: Readonly<{ className?: string; invert?: boolean }>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0',
        invert ? 'plotter-grid plotter-grid-invert' : 'plotter-grid',
        className,
      )}
    />
  )
}

/**
 * The lower edge of a plotter sheet dissolving into the page: three stacked bands of backdrop blur, each stronger than
 * the last and masked to start lower, under a wash that fades to the page colour. The grid softens, then goes — so the
 * sheet ends without a rule and the content below sits on clean paper. Render it after the grid and before the
 * section's content, which stays sharp above it.
 */
export function GridDissolve() {
  return (
    <div aria-hidden="true" className="grid-dissolve">
      <span />
      <span />
      <span />
    </div>
  )
}

/** Grid cells are 30px, so a 90px tick is three cells: the sheet reads `0 · 30 · 60 …` along each edge. */
const TICK_STEP = 90
const TICK_COUNT = 34
const TICKS = Array.from({ length: TICK_COUNT }, (_, index) => index * 30)

/**
 * The coordinate ticks that turn the grid from decoration into a plotted sheet: a numbered x-axis running along the
 * top edge and a y-axis down the right edge, one label every three cells. It is instrumentation, not a label — small
 * mono figures over hairline tick marks, hidden from assistive tech and from small screens where the dock owns the
 * edges.
 */
export function PlotterTicks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden text-[0.625rem] leading-none text-muted-foreground md:block"
    >
      <div className="absolute inset-x-0 top-0 flex">
        {TICKS.map((value) => (
          <span
            key={`x-${value}`}
            className="flex h-5 w-[90px] shrink-0 items-center border-l border-frame/20 pl-1.5 font-mono tabular-nums"
          >
            {value}
          </span>
        ))}
      </div>

      <div className="absolute inset-y-0 right-0 flex flex-col">
        {TICKS.map((value) => (
          <span
            key={`y-${value}`}
            className="flex h-[90px] w-7 shrink-0 items-start justify-end border-t border-frame/20 pt-1 pr-1.5 font-mono tabular-nums"
          >
            {value}
          </span>
        ))}
      </div>
    </div>
  )
}

export { TICK_STEP }

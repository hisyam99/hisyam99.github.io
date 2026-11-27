import type { ReactNode } from 'react'

type SectionOpenerProps = {
  /** Optional small mono label, lowercase and untracked. Because it is a repeated-scaffold risk, it is used on exactly one section (Work). */
  label?: ReactNode
  title: ReactNode
  description?: ReactNode
  as?: 'h1' | 'h2'
  /** Optional anchored index (e.g. `03`) for sections that are a real sequence. */
  index?: string
}

/**
 * The shared section opener: an optional lowercase mono label, a big display title and an optional lede. `as` picks
 * the heading level, so a page's single `<h1>` is the opener variant while every section below it stays an `<h2>`.
 *
 * Deliberately *not* an uppercase tracked eyebrow: the label is lowercase, untracked and used once on the page. The
 * class names are built as plain strings rather than through `cn`, because `tailwind-merge` cannot tell a custom
 * `text-h2` size from a `text-foreground` colour and would drop one.
 */
export function SectionOpener({
  label,
  title,
  description,
  as: Heading = 'h2',
  index,
}: SectionOpenerProps) {
  const titleClass =
    Heading === 'h1'
      ? 'font-display text-display leading-[0.94] tracking-[-0.04em] text-foreground'
      : 'font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground'

  return (
    <div className="flex flex-col gap-5">
      {label || index ? (
        <p className="flex items-baseline gap-3 font-mono text-[0.6875rem] tracking-[0.08em] text-muted-foreground">
          {index ? <span className="tabular-nums">{index}</span> : null}
          {label ? <span className="lowercase">{label}</span> : null}
        </p>
      ) : null}
      <Heading className={titleClass}>{title}</Heading>
      {description ? (
        <p className="max-w-[54ch] text-lead leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}

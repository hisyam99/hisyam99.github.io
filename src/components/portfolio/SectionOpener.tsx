import type { ReactNode } from 'react'

type SectionOpenerProps = {
  title: ReactNode
  description?: ReactNode
  as?: 'h1' | 'h2'
}

/**
 * The shared section opener: a big display title and an optional lede, nothing above the title — the heading carries
 * its own weight. `as` picks the heading level, so a page's single `<h1>` is the opener variant while every section
 * below it stays an `<h2>`.
 *
 * The class names are built as plain strings rather than through `cn`, because `tailwind-merge` cannot tell a custom
 * `text-h2` size from a `text-foreground` colour and would drop one.
 */
export function SectionOpener({
  title,
  description,
  as: Heading = 'h2',
}: SectionOpenerProps) {
  const titleClass =
    Heading === 'h1'
      ? 'font-display text-display leading-[0.94] tracking-[-0.04em] text-foreground'
      : 'font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground'

  return (
    <div className="flex flex-col gap-5">
      <Heading className={titleClass}>{title}</Heading>
      {description ? (
        <p className="max-w-[56ch] text-lead leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}

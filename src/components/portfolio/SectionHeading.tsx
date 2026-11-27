import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow: ReactNode
  title: ReactNode
  description?: ReactNode
  as?: 'h1' | 'h2'
}

/**
 * The shared section masthead: a small mono eyebrow, the display-type title and an optional lede. `as` picks the
 * heading level, so the hero owns the page's single `<h1>` while every other section stays an `<h2>`.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = 'h2',
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
        {eyebrow}
      </p>
      <Heading className="font-display text-3xl leading-tight text-foreground md:text-4xl">
        {title}
      </Heading>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}

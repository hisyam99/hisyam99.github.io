import type { ReactNode } from 'react'

type StatementHeadingProps = {
  /** The heading level. Every secondary page opens with its own `<h1>`; only the home hero keeps its name line. */
  as?: 'h1' | 'h2'
  /** The sans lead, held at the heaviest weight the statement uses. */
  lead: ReactNode
  /** The serif italic turn that carries the scope or the place. */
  aside?: ReactNode
  /** The mono tail with the technical tags — three families, three arrivals, exactly as the home hero states it. */
  meta?: ReactNode
  /** Appended after the shared statement recipe. Kept as a plain string, never `cn`: `tailwind-merge` cannot tell a
   * custom `text-h2` size from a `text-foreground` colour and would drop one. */
  className?: string
}

/**
 * The mixed-font statement — sans lead, serif-italic aside, mono tail — shared by the secondary page openers so the
 * home hero's specimen line becomes the site's page-title vocabulary rather than a one-off. Each segment arrives its
 * own way through the `.mix` keyframes in `styles.css`; the families and the layout hold without motion.
 */
export function StatementHeading({
  as: Heading = 'h1',
  lead,
  aside,
  meta,
  className,
}: StatementHeadingProps) {
  const classes = [
    'text-h2 leading-[1.1] tracking-[-0.02em] text-balance text-foreground',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Heading className={classes}>
      <span className="mix mix-sans font-semibold">{lead}</span>
      {aside ? (
        <>
          {' '}
          <span className="mix mix-serif text-muted-foreground italic">
            {aside}
          </span>
        </>
      ) : null}
      {meta ? (
        <>
          {' '}
          <span className="mix mix-mono align-[0.06em] text-[0.6em] leading-[1.5] tracking-[0.02em] text-muted-foreground">
            {meta}
          </span>
        </>
      ) : null}
    </Heading>
  )
}

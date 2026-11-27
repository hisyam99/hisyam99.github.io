import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

/** The not-found page, prerendered to a real `404.html`. One `<h1>`, on the plotter grid, back home. */
export function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-5 overflow-hidden bg-background px-4 text-center">
      <div
        aria-hidden="true"
        className="plotter-grid pointer-events-none absolute inset-0"
      />
      <p className="relative font-mono text-mono text-muted-foreground">404</p>
      <h1 className="relative font-display text-display leading-[0.98] tracking-[-0.03em] text-foreground">
        <Trans>Not found.</Trans>
      </h1>
      <p className="relative text-lead text-muted-foreground">
        <Trans>This page could not be found.</Trans>
      </p>
      <Link
        to="/"
        className="relative text-foreground underline underline-offset-4 hover:text-muted-foreground"
      >
        <Trans>Back to home</Trans>
      </Link>
    </div>
  )
}

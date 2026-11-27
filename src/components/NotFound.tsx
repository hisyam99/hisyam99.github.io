import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

export function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center">
      <h1 className="font-display text-4xl">404</h1>
      <p className="text-muted-foreground">
        <Trans>This page could not be found.</Trans>
      </p>
      <Link to="/" className="text-primary underline-offset-4 hover:underline">
        <Trans>Back to home</Trans>
      </Link>
    </div>
  )
}

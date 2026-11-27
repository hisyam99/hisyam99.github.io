import { Link } from '@tanstack/react-router'

import { OWNER_NAME } from '@/lib/site'
import { cn } from '@/lib/utils'

/** The shell's wordmark: the owner's name, linked back to the home page. */
export function Logo({
  to = '/',
  className,
}: Readonly<{ to?: string; className?: string }>) {
  return (
    <Link
      to={to}
      className={cn('flex min-w-0 items-center gap-3', className)}
      aria-label={OWNER_NAME}
    >
      <span className="font-display block truncate text-lg text-foreground">
        {OWNER_NAME}
      </span>
    </Link>
  )
}

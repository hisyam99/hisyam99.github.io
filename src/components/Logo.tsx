import { Link } from '@tanstack/react-router'

import { OWNER_NAME } from '@/lib/site'
import { cn } from '@/lib/utils'

/**
 * The shell's wordmark: the site's domain, linked back to the home page. The accessible name stays the owner's full
 * name, since "hisyam.net" is a terse visible label but the link is really "go to Muhammad Hisyam Kamil's home".
 */
export function Logo({
  to = '/',
  className,
}: Readonly<{ to?: string; className?: string }>) {
  return (
    <Link
      to={to}
      className={cn('inline-flex items-center', className)}
      aria-label={OWNER_NAME}
    >
      <span className="font-display text-lg tracking-[-0.01em] text-foreground">
        hisyam.net
      </span>
    </Link>
  )
}

import { useEffect, useState } from 'react'
import { Trans } from '@lingui/react/macro'
import { Mail } from 'lucide-react'

import { OWNER_NAME } from '@/lib/site'

/**
 * Task 3 replaces the local constant below with `CONTACT_EMAIL` from `src/lib/site.ts`, and adds the social links.
 * Until then the footer works without them.
 */
const CONTACT_EMAIL = 'hello@hisyam.net'

const NAV_LINKS = [
  { to: '/' as const, label: <Trans>Home</Trans> },
  { to: '/projects' as const, label: <Trans>Projects</Trans> },
  { to: '/about' as const, label: <Trans>About</Trans> },
  { to: '/contact' as const, label: <Trans>Contact</Trans> },
]

const linkClass = 'text-muted-foreground hover:text-foreground'

/**
 * The current year in local time. Reads on the client only, so the server and the first client render agree and the
 * prerendered HTML stays free of a hydration mismatch.
 */
function CurrentYear() {
  const [year, setYear] = useState<number | null>(null)
  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])
  if (year === null) return <>&nbsp;</>
  return <>{year}</>
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-2">
          <p className="font-display text-lg text-foreground">{OWNER_NAME}</p>
        </div>

        <nav className="flex flex-col gap-2 text-sm" aria-label="Footer">
          <p className="font-display text-foreground">
            <Trans>Explore</Trans>
          </p>
          {NAV_LINKS.map((link) => (
            <a key={link.to} href={link.to} className={linkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <p className="font-display text-foreground">
            <Trans>Get in touch</Trans>
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={`inline-flex items-center gap-2 ${linkClass}`}
          >
            <Mail className="size-3.5" />
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-8 text-xs text-muted-foreground">
        <p>
          &copy; <CurrentYear /> {OWNER_NAME}
        </p>
      </div>
    </footer>
  )
}

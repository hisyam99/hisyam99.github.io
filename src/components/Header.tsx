import { useState } from 'react'
import { useLocation } from '@tanstack/react-router'
import { Languages, Menu, X } from 'lucide-react'
import { Trans, useLingui } from '@lingui/react/macro'

import { ContrastToggle } from '@/components/contrast-toggle'
import { Logo } from '@/components/Logo'
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import { activateLocale } from '@/i18n'
import {
  DEFAULT_LOCALE,
  LOCALE_LABELS,
  getOppositeLocale,
  type Locale,
} from '@/lib/locale-constants'
import { cn } from '@/lib/utils'

/** The fixed shell bar: wordmark, primary nav, the three controls and the mobile menu. */
export function Header() {
  const { pathname } = useLocation()
  const { i18n, t } = useLingui()
  const [open, setOpen] = useState(false)

  const currentLocale = (i18n.locale || DEFAULT_LOCALE) as Locale
  const other = getOppositeLocale(currentLocale)

  const links = [
    { to: '/' as const, label: <Trans>Home</Trans> },
    { to: '/projects' as const, label: <Trans>Projects</Trans> },
    { to: '/about' as const, label: <Trans>About</Trans> },
    { to: '/contact' as const, label: <Trans>Contact</Trans> },
  ]

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto grid h-16 max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <div className="min-w-0">
          <Logo to="/" />
        </div>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => {
            const active =
              link.to === '/' ? pathname === '/' : pathname.startsWith(link.to)
            return (
              // Plain anchors for now: `/projects`, `/about` and `/contact` are created in Task 6, so the router's
              // strictly-typed `<Link>` cannot point at them yet. Task 6 converts this nav to `<Link>`.
              <a
                key={link.to}
                href={link.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex h-9 items-center rounded-lg px-3 text-sm transition-colors',
                  active
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="outline"
            size="icon-sm"
            className="w-auto gap-1.5 px-3"
            onClick={() => activateLocale(i18n, other)}
            title={LOCALE_LABELS[other]}
            aria-label={t`Switch language to ${LOCALE_LABELS[other]}`}
          >
            <Languages className="size-4" />
            <span className="font-display min-w-4 text-center text-[12px] leading-none">
              {LOCALE_LABELS[other]}
            </span>
          </Button>
          <ContrastToggle />
          <ModeToggle />
          <Button
            variant="outline"
            size="icon-sm"
            className="md:hidden"
            aria-expanded={open}
            aria-label={t`Toggle navigation menu`}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-surface px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Main">
            {links.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}

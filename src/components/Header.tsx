import { Link, useLocation } from '@tanstack/react-router'
import {
  FolderKanban,
  House,
  Languages,
  Mail,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { useLingui } from '@lingui/react/macro'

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
import { PRIMARY_NAV } from '@/lib/nav'
import { cn } from '@/lib/utils'

/** Icons for the mobile bottom dock, keyed by destination. */
const DOCK_ICONS: Record<string, LucideIcon> = {
  '/': House,
  '/projects': FolderKanban,
  '/about': UserRound,
  '/contact': Mail,
}

function isActive(pathname: string, to: string) {
  return to === '/' ? pathname === '/' : pathname.startsWith(to)
}

/**
 * The bottom dock, shown under `md` only: a fixed paper card on ink hairlines with the four destinations and a theme
 * button, each a 44px-plus target and padded clear of the home indicator. It is a sibling of `<header>` rather than
 * inside it, so the page has one banner landmark.
 */
function Dock() {
  const { pathname } = useLocation()
  const { t } = useLingui()

  return (
    <nav
      aria-label={t`Main`}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto flex max-w-5xl items-stretch justify-around px-1">
        {PRIMARY_NAV.map((link) => {
          const Icon = DOCK_ICONS[link.to] ?? House
          const active = isActive(pathname, link.to)
          return (
            <li key={link.to} className="flex-1">
              <Link
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-1 px-1 font-mono text-mono',
                  active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {link.label}
              </Link>
            </li>
          )
        })}
        <li className="flex flex-1 items-stretch justify-center">
          <ModeToggle className="h-auto min-h-14 w-full rounded-none" />
        </li>
      </ul>
    </nav>
  )
}

/** The top bar: wordmark, the primary nav (Work / About / Contact) and the language, contrast and theme controls. */
export function Header() {
  const { pathname } = useLocation()
  const { i18n, t } = useLingui()

  const currentLocale = (i18n.locale || DEFAULT_LOCALE) as Locale
  const other = getOppositeLocale(currentLocale)
  // The desktop bar drops Home (the wordmark is the way home); the dock keeps all four destinations.
  const desktopNav = PRIMARY_NAV.filter((link) => link.to !== '/')

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
          <Logo to="/" />

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label={t`Main`}
          >
            {desktopNav.map((link) => {
              const active = isActive(pathname, link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex h-9 items-center rounded-md px-3 text-small',
                    active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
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
            <ModeToggle className="hidden md:inline-flex" />
          </div>
        </div>
      </header>

      <Dock />
    </>
  )
}

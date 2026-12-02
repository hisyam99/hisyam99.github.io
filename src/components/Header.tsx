import { useEffect, useState } from 'react'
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
 * The bottom dock, shown under `md` only: a fixed glass card on a hairline border with the four destinations and a
 * theme button (icon over label, like the rest), each a 44px-plus target and padded clear of the home indicator. A soft
 * indicator fills the active cell edge to edge and slides between the destinations (`transform` only) so the active
 * page is legible at a glance. It is a sibling of `<header>` rather than inside it, so the page has one banner
 * landmark.
 */
function Dock() {
  const { pathname } = useLocation()
  const { t } = useLingui()
  // The indicator is a fifth equal column, so its index is the destination's position among the four nav items.
  const activeIndex = Math.max(
    0,
    PRIMARY_NAV.findIndex((link) => isActive(pathname, link.to)),
  )

  return (
    <nav
      aria-label={t`Main`}
      className="dock fixed inset-x-0 bottom-0 z-40 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="relative mx-auto flex max-w-6xl items-stretch">
        <span
          aria-hidden="true"
          className="dock__indicator"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {PRIMARY_NAV.map((link) => {
          const Icon = DOCK_ICONS[link.to] ?? House
          const active = isActive(pathname, link.to)
          return (
            <li key={link.to} className="relative flex-1">
              <Link
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-1 px-1 text-xs transition-colors duration-300',
                  active ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {link.label}
              </Link>
            </li>
          )
        })}
        <li className="relative flex flex-1 items-stretch justify-center">
          <ModeToggle dock />
        </li>
      </ul>
    </nav>
  )
}

/** The top bar: wordmark, the primary nav (Work / About / Contact) and the language and theme controls. */
export function Header() {
  const { pathname } = useLocation()
  const { i18n, t } = useLingui()
  // Past the first few pixels the bar becomes glass: more translucent, elevated and a touch shorter. One passive
  // listener, rAF-throttled, toggles the `data-scrolled` state the stylesheet keys off.
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      setScrolled(window.scrollY > 8)
    }
    const onScroll = () => {
      if (ticking) return
      ticking = true
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(update)
      } else {
        update()
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const currentLocale = (i18n.locale || DEFAULT_LOCALE) as Locale
  const other = getOppositeLocale(currentLocale)
  // The desktop bar drops Home (the wordmark is the way home); the dock keeps all four destinations.
  const desktopNav = PRIMARY_NAV.filter((link) => link.to !== '/')

  return (
    <>
      <header
        data-scrolled={scrolled ? 'true' : undefined}
        className="site-header fixed inset-x-0 top-0 z-40 border-b border-border"
      >
        <div className="site-header__bar mx-auto flex max-w-6xl items-center justify-between gap-4 px-5">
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
                    'inline-flex h-9 items-center rounded-md px-3 text-small transition-colors duration-300',
                    active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <span className="link-underline">{link.label}</span>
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
            <ModeToggle className="hidden md:inline-flex" />
          </div>
        </div>
      </header>

      <Dock />
    </>
  )
}

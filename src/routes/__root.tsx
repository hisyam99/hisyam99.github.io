import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import { I18nProvider } from '@lingui/react'
import type { I18n } from '@lingui/core'
import { msg } from '@lingui/core/macro'

import { NotFound } from '@/components/NotFound'
import { ThemeProvider } from '@/components/theme-provider'
import { DEFAULT_LOCALE } from '@/lib/locale-constants'

import bricolageUrl from '../assets/fonts/bricolage-grotesque-700.woff2?url'
import hankenUrl from '../assets/fonts/hanken-grotesk.woff2?url'
import monoUrl from '../assets/fonts/jetbrains-mono-400.woff2?url'
import appCss from '../styles.css?url'

/**
 * The faces every page draws on its first screen — the display face for the wordmark and titles, the sans for the
 * text, the mono for labels — preloaded so they download alongside the stylesheet instead of after it. Each URL is the
 * same hashed file the stylesheet's `@font-face` points at. Page-specific faces are preloaded by their route.
 */
const FONT_PRELOADS = [bricolageUrl, hankenUrl, monoUrl].map((href) => ({
  rel: 'preload',
  as: 'font',
  type: 'font/woff2',
  href,
  crossOrigin: 'anonymous' as const,
}))

export const Route = createRootRouteWithContext<{
  i18n: I18n
}>()({
  // No `beforeLoad` locale activation: the prerendered HTML is always `DEFAULT_LOCALE`, and the stored choice is
  // applied after hydration by `useStoredLocale`, called from inside the page tree (see `src/i18n.ts`).
  // Fallback <head> only: the fallback title and description, the stylesheet, the manifest and the icons. Canonical,
  // Open Graph and structured data are added per page (see the route heads), not here.
  head: ({ match }) => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        title: match.context.i18n._(
          msg`Muhammad Hisyam Kamil — Software Engineer`,
        ),
      },
      {
        name: 'description',
        content: match.context.i18n._(
          msg`The personal portfolio of Muhammad Hisyam Kamil, a software engineer.`,
        ),
      },
    ],
    links: [
      ...FONT_PRELOADS,
      { rel: 'stylesheet', href: appCss },
      { rel: 'manifest', href: '/manifest.json' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})

function RootDocument({ children }: Readonly<{ children: React.ReactNode }>) {
  const { i18n } = Route.useRouteContext()

  return (
    <I18nProvider i18n={i18n}>
      {/*
        `lang` is a constant, never the live locale: React only writes attributes whose props change, so this stays
        "en" in the tree and never fights the value `activateLocale` sets on `document.documentElement` after
        hydration. `suppressHydrationWarning` covers the attribute the client updates.
      */}
      <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
        <head>
          <HeadContent />
        </head>
        <body className="font-sans antialiased">
          <ThemeProvider defaultTheme="system" storageKey="theme">
            {children}
          </ThemeProvider>
          <Scripts />
        </body>
      </html>
    </I18nProvider>
  )
}

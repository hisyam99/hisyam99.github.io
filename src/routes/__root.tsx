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
import { getContrastScript } from '@/components/contrast-toggle'
import { DEFAULT_LOCALE } from '@/lib/locale-constants'

import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/jetbrains-mono'
import appCss from '../styles.css?url'

export const Route = createRootRouteWithContext<{
  i18n: I18n
}>()({
  // No `beforeLoad` locale activation: the prerendered HTML is always `DEFAULT_LOCALE`, and the stored choice is
  // applied after hydration by `useStoredLocale`, called from inside the page tree (see `src/i18n.ts`).
  // Fallback <head> only: the fallback title and description. Canonical, Open Graph and structured data are added
  // per page (see the route heads), not here.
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
      { rel: 'stylesheet', href: appCss },
      { rel: 'manifest', href: '/manifest.json' },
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
          {/* The high-contrast appearance has to land before first paint, like the theme does. */}
          <script
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: getContrastScript() }}
          />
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

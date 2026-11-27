import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { createI18n } from './i18n'
import { DEFAULT_LOCALE } from './lib/locale-constants'
import { NotFound } from './components/NotFound'

export function getRouter() {
  // The prerendered HTML is always `DEFAULT_LOCALE` — a static host has no request cookie to read — so the router
  // must build its i18n with the same locale the first client render uses. The stored choice is applied after
  // hydration by `useStoredLocale` (see `src/i18n.ts`); reading the cookie here would make the first render disagree
  // with the served HTML.
  const i18n = createI18n(DEFAULT_LOCALE)

  const router = createTanStackRouter({
    routeTree,
    context: {
      i18n,
    },
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    // `/About` and `/ABOUT` would otherwise serve the same page as `/about` under a 200: a duplicate URL with no
    // reason to exist. Unknown paths fall through to the 404.
    caseSensitive: true,
    defaultNotFoundComponent: NotFound,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}

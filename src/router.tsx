import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { createI18n, getStoredLocale } from './i18n'
import { NotFound } from './components/NotFound'

export function getRouter() {
  const locale = getStoredLocale()
  const i18n = createI18n(locale)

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

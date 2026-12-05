// @rstest-environment happy-dom
import { afterEach, describe, expect, test } from '@rstest/core'
import { cleanup, render, screen, within } from '@testing-library/react'
import { I18nProvider } from '@lingui/react'
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'

import { createI18n } from '@/i18n'
import { Route as PublicRoute } from '@/routes/_public'
import { Route as HomeRoute } from '@/routes/_public/index'

/*
 * The route files keep their page components unexported so TanStack's code splitter can move each into its own chunk;
 * the test runner drops the Start plugin, so `options.component` is the plain component here.
 */
const PublicLayout = PublicRoute.options.component!
const HomePage = HomeRoute.options.component!

afterEach(() => {
  cleanup()
})

/**
 * A tiny in-memory router that mounts the real `PublicLayout` (Header + Outlet + Footer) with the real home page as
 * its index child. The file route tree's root shell renders `<html>` and TanStack Start's `<Scripts>`, which a DOM
 * test does not want; this composes the same components without it. Stub routes are registered for the nav targets so
 * the test keeps passing when Task 6 swaps those anchors for typed `<Link>`s.
 */
function renderHome() {
  const stub = (path: string) =>
    createRoute({
      getParentRoute: () => layoutRoute,
      path,
      component: () => null,
    })

  const rootRoute = createRootRoute()
  const layoutRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: '_public',
    component: PublicLayout,
  })
  const indexRoute = createRoute({
    getParentRoute: () => layoutRoute,
    path: '/',
    component: HomePage,
  })

  const router = createRouter({
    routeTree: rootRoute.addChildren([
      layoutRoute.addChildren([
        indexRoute,
        stub('/projects'),
        stub('/about'),
        stub('/contact'),
        stub('/privacy'),
        stub('/credits'),
      ]),
    ]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })

  const i18n = createI18n('en')
  return render(
    <I18nProvider i18n={i18n}>
      <RouterProvider router={router} />
    </I18nProvider>,
  )
}

describe('app shell', () => {
  test('renders exactly one <h1> on the home hero', async () => {
    renderHome()

    const headings = await screen.findAllByRole('heading', { level: 1 })

    expect(headings).toHaveLength(1)
    expect(headings[0]?.textContent).toContain('Muhammad Hisyam Kamil')
  })

  test('shows a Work nav link in the header', async () => {
    renderHome()

    const header = await screen.findByRole('banner')
    expect(within(header).getByRole('link', { name: 'Work' })).toBeTruthy()
  })
})

// @rstest-environment happy-dom
import { afterEach, describe, expect, test } from '@rstest/core'
import { cleanup, render, screen } from '@testing-library/react'
import { I18nProvider } from '@lingui/react'
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'

import { Footer } from '@/components/Footer'
import { createI18n } from '@/i18n'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '@/lib/site'

afterEach(() => {
  cleanup()
})

/**
 * The Footer's "Explore" nav points at real routes with typed `<Link>`s, which need a router. This mounts the Footer
 * as the layout component of a tiny in-memory router with stub child routes, mirroring `shell.test.tsx`.
 */
function renderFooter() {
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
    component: Footer,
  })
  const indexRoute = createRoute({
    getParentRoute: () => layoutRoute,
    path: '/',
    component: () => null,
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

  return render(
    <I18nProvider i18n={createI18n('en')}>
      <RouterProvider router={router} />
    </I18nProvider>,
  )
}

describe('Footer identity', () => {
  test('shows the contact email as a mailto link', async () => {
    renderFooter()

    const link = await screen.findByRole('link', { name: CONTACT_EMAIL })
    expect(link.getAttribute('href')).toBe(`mailto:${CONTACT_EMAIL}`)
  })

  test('renders each social as an accessible external link', async () => {
    renderFooter()

    const github = await screen.findByRole('link', { name: 'GitHub' })
    expect(github.getAttribute('href')).toBe(GITHUB_URL)
    expect(github.getAttribute('target')).toBe('_blank')

    const linkedin = screen.getByRole('link', { name: 'LinkedIn' })
    expect(linkedin.getAttribute('href')).toBe(LINKEDIN_URL)
  })

  test('links to the legal pages from the footer', async () => {
    renderFooter()

    expect(
      (await screen.findByRole('link', { name: 'Privacy' })).getAttribute('href'),
    ).toBe('/privacy')
    expect(screen.getByRole('link', { name: 'Credits' }).getAttribute('href')).toBe(
      '/credits',
    )
  })

  test('does not render a dead résumé link while RESUME_URL is empty', async () => {
    expect(RESUME_URL).toBe('')
    renderFooter()

    await screen.findByRole('link', { name: CONTACT_EMAIL })

    const hrefs = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(hrefs).not.toContain('')
  })
})

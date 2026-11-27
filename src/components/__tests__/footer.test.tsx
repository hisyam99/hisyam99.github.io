// @rstest-environment happy-dom
import { afterEach, describe, expect, test } from '@rstest/core'
import { cleanup, render, screen } from '@testing-library/react'
import { I18nProvider } from '@lingui/react'

import { Footer } from '@/components/Footer'
import { createI18n } from '@/i18n'
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '@/lib/site'

afterEach(() => {
  cleanup()
})

function renderFooter() {
  return render(
    <I18nProvider i18n={createI18n('en')}>
      <Footer />
    </I18nProvider>,
  )
}

describe('Footer identity', () => {
  test('shows the contact email as a mailto link', () => {
    renderFooter()

    const link = screen.getByRole('link', { name: CONTACT_EMAIL })
    expect(link.getAttribute('href')).toBe(`mailto:${CONTACT_EMAIL}`)
  })

  test('renders each social as an accessible external link', () => {
    renderFooter()

    const github = screen.getByRole('link', { name: 'GitHub' })
    expect(github.getAttribute('href')).toBe(GITHUB_URL)
    expect(github.getAttribute('target')).toBe('_blank')

    const linkedin = screen.getByRole('link', { name: 'LinkedIn' })
    expect(linkedin.getAttribute('href')).toBe(LINKEDIN_URL)
  })

  test('does not render a dead résumé link while RESUME_URL is empty', () => {
    expect(RESUME_URL).toBe('')
    renderFooter()

    const hrefs = screen
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'))
    expect(hrefs).not.toContain('')
  })
})

import { describe, expect, test } from '@rstest/core'

import { CONTACT_EMAIL, SITE_URL, SOCIALS } from '@/lib/site'

describe('site identity', () => {
  test('SITE_URL falls back to the production origin when unset', () => {
    expect(SITE_URL).toBe('https://hisyam.net')
  })

  test('CONTACT_EMAIL is a plain email address', () => {
    expect(CONTACT_EMAIL).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)
  })

  test('every social link points at an https URL', () => {
    expect(SOCIALS.length).toBeGreaterThan(0)
    for (const social of SOCIALS) {
      expect(social.url.startsWith('https://')).toBe(true)
    }
  })
})

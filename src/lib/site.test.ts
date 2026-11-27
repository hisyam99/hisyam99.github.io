import { describe, expect, test } from '@rstest/core'

import { CONTACT_EMAIL, SITE_URL, SOCIALS } from '@/lib/site'

describe('site identity', () => {
  test('SITE_URL is a full https origin', () => {
    const url = new URL(SITE_URL)
    expect(url.protocol).toBe('https:')
    expect(url.origin).toBe(SITE_URL.replace(/\/$/, ''))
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

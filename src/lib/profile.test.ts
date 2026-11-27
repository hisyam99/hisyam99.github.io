import { describe, expect, test } from '@rstest/core'

import { PROJECTS } from '@/lib/profile'

describe('profile projects', () => {
  test('has at least one project', () => {
    expect(PROJECTS.length).toBeGreaterThan(0)
  })

  test('slugs are unique and url-safe', () => {
    const slugs = PROJECTS.map((project) => project.slug)

    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/)
    }
  })

  test('every project has a live or code link', () => {
    for (const project of PROJECTS) {
      const hasLink = Boolean(project.links.live || project.links.code)
      expect(hasLink).toBe(true)
    }
  })
})

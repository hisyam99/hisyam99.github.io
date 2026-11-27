import { describe, expect, test } from '@rstest/core'

import { PROJECTS } from '@/lib/profile'

describe('profile projects', () => {
  test('has at least one project', () => {
    expect(PROJECTS.length).toBeGreaterThan(0)
  })

  test('slugs are unique and kebab-case', () => {
    const slugs = PROJECTS.map((project) => project.slug)

    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    }
  })

  test('every project carries its identifying copy', () => {
    for (const project of PROJECTS) {
      expect(project.name.trim()).not.toBe('')
      expect(project.summary.trim()).not.toBe('')
      expect(project.kind.trim()).not.toBe('')
      expect(project.year).toMatch(/^\d{4}$/)
      expect(project.stack.length).toBeGreaterThan(0)
      for (const tool of project.stack) {
        expect(tool.trim()).not.toBe('')
      }
    }
  })

  test('every provided link is a full https URL', () => {
    for (const project of PROJECTS) {
      for (const link of [project.links.live, project.links.code]) {
        if (link === undefined) continue
        expect(link.startsWith('https://')).toBe(true)
        expect(() => new URL(link)).not.toThrow()
      }
    }
  })
})

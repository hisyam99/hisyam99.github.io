import { existsSync } from 'node:fs'
import { join } from 'node:path'

import { describe, expect, test } from '@rstest/core'

import { FEATURED_PROJECTS, PROJECTS, type Shot } from '@/lib/profile'

function shotsOf(project: (typeof PROJECTS)[number]): readonly Shot[] {
  const media = project.media
  if (!media) return []
  return media.kind === 'phones' ? media.shots : [media.shot]
}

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
      expect(project.period).toContain(project.year)
      expect(project.context.trim()).not.toBe('')
      expect(project.role.trim()).not.toBe('')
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

  test('every screenshot exists in public/ and has alt text', () => {
    for (const project of PROJECTS) {
      for (const shot of shotsOf(project)) {
        expect(shot.alt.trim()).not.toBe('')
        expect(shot.srcSet.at(-1)?.src).toBe(shot.src)
        for (const file of shot.srcSet) {
          expect(existsSync(join(process.cwd(), 'public', file.src))).toBe(true)
        }
      }
    }
  })

  test('the home selection is a non-empty subset of the projects', () => {
    expect(FEATURED_PROJECTS.length).toBeGreaterThan(0)
    for (const project of FEATURED_PROJECTS) {
      expect(PROJECTS).toContain(project)
    }
  })
})

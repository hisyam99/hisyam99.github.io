import { describe, expect, test } from '@rstest/core'

import { PROJECTS } from '@/lib/profile'
import { buildStructuredData, pageHead } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/lib/site'

const projectsSeo = {
  path: '/projects',
  title: 'Projects — Muhammad Hisyam Kamil',
  description:
    'Selected work from Muhammad Hisyam Kamil: the problem each project answers, the role taken, the stack behind it and where to see the live or source result.',
} as const

describe('pageHead', () => {
  test('canonical self-references the page path', () => {
    const head = pageHead(projectsSeo)

    expect(head.links[0]?.href).toBe('https://hisyam.net/projects')
  })

  test('home canonical is the origin with a trailing slash', () => {
    const head = pageHead({ ...projectsSeo, path: '/' })

    expect(head.links[0]?.href).toBe('https://hisyam.net/')
  })

  test('og:url matches the canonical, never the home page', () => {
    const head = pageHead(projectsSeo)
    const ogUrl = head.meta.find((entry) => entry['property'] === 'og:url')

    expect(ogUrl?.['content']).toBe('https://hisyam.net/projects')
  })

  test('emits a single ld+json script for the page graph', () => {
    const head = pageHead(projectsSeo)

    expect(head.scripts).toHaveLength(1)
    expect(head.scripts[0]?.['type']).toBe('application/ld+json')
  })
})

describe('buildStructuredData', () => {
  const nodes = (seo: Parameters<typeof buildStructuredData>[0]) =>
    buildStructuredData(seo)['@graph']
  const ofType = (graph: readonly Record<string, unknown>[], type: string) =>
    graph.filter((node) => node['@type'] === type)

  test('always describes the Person, Organization and WebSite, wired together', () => {
    const graph = nodes(projectsSeo)

    expect(ofType(graph, 'Person')).toHaveLength(1)
    expect(ofType(graph, 'Organization')).toHaveLength(1)

    const person = ofType(graph, 'Person')[0]
    expect(person?.['email']).toBe(CONTACT_EMAIL)
    expect(person?.['worksFor']).toEqual({
      '@id': 'https://hisyam.net/#organization',
    })

    const website = ofType(graph, 'WebSite')[0]
    expect(website?.['publisher']).toEqual({
      '@id': 'https://hisyam.net/#organization',
    })
  })

  test('uses ProfilePage on the home page and WebPage elsewhere', () => {
    expect(
      ofType(nodes({ ...projectsSeo, path: '/' }), 'ProfilePage'),
    ).toHaveLength(1)
    expect(ofType(nodes(projectsSeo), 'WebPage')).toHaveLength(1)
  })

  test('adds a BreadcrumbList off the home page only', () => {
    expect(ofType(nodes(projectsSeo), 'BreadcrumbList')).toHaveLength(1)
    expect(
      ofType(nodes({ ...projectsSeo, path: '/' }), 'BreadcrumbList'),
    ).toHaveLength(0)
  })

  test('lists the projects as an ItemList when provided', () => {
    const graph = nodes({ ...projectsSeo, projects: PROJECTS })
    const list = ofType(graph, 'ItemList')[0]

    expect(list?.['itemListElement']).toHaveLength(PROJECTS.length)
  })
})

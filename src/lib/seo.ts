/**
 * Everything a crawler needs, in one place, per page.
 *
 * The graph follows the shape search engines expect today: one `Person` (the owner), one `Organization` (his practice)
 * and one `WebSite` for the whole site, the page itself (`ProfilePage` on `/`, `WebPage` elsewhere), a `BreadcrumbList`
 * that spells out where a subpage sits, and an `ItemList` of the projects on `/projects`. A page states its **own**
 * canonical: pointing every page at the home page would keep the subpages out of the index.
 */

import type { Project } from '@/lib/profile'
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  OWNER_NAME,
  PHONE,
  ROLE,
  SITE_URL,
  TAGLINE,
  WAKATIME_URL,
} from '@/lib/site'

const PERSON_ID = `${SITE_URL}/#person`
const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`

/**
 * The social-card image. No card ships in v1: the plan removes the base's `public/og.jpg` and no task adds a
 * replacement, so there is nothing to point at yet. Kept as a named constant (typed `string`, not the literal `''`)
 * so shipping a card is a one-line change here, mirroring how an empty `RESUME_URL` is tolerated in `src/lib/site.ts`.
 */
const OG_IMAGE_URL: string = ''

export type PageSeo = {
  /** Site-absolute path, '/' for the home page. */
  path: string
  /** The document title, including the owner's name so it stands alone in a tab or a search result. */
  title: string
  /** A unique 120–160 character summary for search results and link previews. */
  description: string
  /** Extra breadcrumb hops between the home page and this one. */
  trail?: string[]
  /** Only the projects page: the projects to describe as an `ItemList`. */
  projects?: readonly Project[]
}

function absolute(path: string) {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
}

/** The JSON-LD graph for one page: `Person` + `Organization` + `WebSite` everywhere, the page node, its breadcrumb trail and items. */
export function buildStructuredData({
  path,
  title,
  description,
  trail,
  projects,
}: PageSeo) {
  const url = absolute(path)
  const pageId = `${url}#${path === '/' ? 'profilepage' : 'webpage'}`

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: OWNER_NAME,
      url: `${SITE_URL}/`,
      jobTitle: ROLE,
      description: TAGLINE,
      email: CONTACT_EMAIL,
      telephone: PHONE,
      sameAs: [GITHUB_URL, LINKEDIN_URL, WAKATIME_URL],
      worksFor: { '@id': ORG_ID },
    },
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: OWNER_NAME,
      url: `${SITE_URL}/`,
      email: CONTACT_EMAIL,
      founder: { '@id': PERSON_ID },
      sameAs: [GITHUB_URL, LINKEDIN_URL, WAKATIME_URL],
    },
    {
      '@type': 'WebSite',
      '@id': SITE_ID,
      url: `${SITE_URL}/`,
      name: `${OWNER_NAME} — ${ROLE}`,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
    path === '/'
      ? {
          '@type': 'ProfilePage',
          '@id': pageId,
          url,
          name: title,
          description,
          isPartOf: { '@id': SITE_ID },
          inLanguage: 'en',
          about: { '@id': PERSON_ID },
          mainEntity: { '@id': PERSON_ID },
        }
      : {
          '@type': 'WebPage',
          '@id': pageId,
          url,
          name: title,
          description,
          isPartOf: { '@id': SITE_ID },
          inLanguage: 'en',
          breadcrumb: { '@id': `${url}#breadcrumb` },
        },
  ]

  if (path !== '/') {
    const hops = ['Home', ...(trail ?? []), title]
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: hops.map((name, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        // The home crumb and the current page resolve to a URL; an intermediate trail hop names a section we have no
        // page for, so it carries a name only (a valid `ListItem`).
        ...(index === 0
          ? { item: `${SITE_URL}/` }
          : index === hops.length - 1
            ? { item: url }
            : {}),
      })),
    })
  }

  if (projects?.length) {
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#projects`,
      name: 'Projects',
      itemListElement: projects.map((project, index) => {
        const link = project.links.live ?? project.links.code
        return {
          '@type': 'ListItem',
          position: index + 1,
          name: project.name,
          description: project.summary,
          ...(link ? { url: link } : {}),
        }
      }),
    })
  }

  return { '@context': 'https://schema.org', '@graph': graph }
}

/**
 * The `<head>` entries for one page: its title and description, its own canonical URL, its social card and the
 * structured data above.
 */
export function pageHead(seo: PageSeo): {
  meta: Record<string, unknown>[]
  links: Record<string, unknown>[]
  scripts: Record<string, unknown>[]
} {
  const url = absolute(seo.path)

  const meta: Record<string, unknown>[] = [
    { title: seo.title },
    { name: 'description', content: seo.description },
    {
      name: 'robots',
      content:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    { property: 'og:type', content: seo.path === '/' ? 'profile' : 'website' },
    { property: 'og:site_name', content: OWNER_NAME },
    { property: 'og:url', content: url },
    { property: 'og:title', content: seo.title },
    { property: 'og:description', content: seo.description },
    { property: 'og:locale', content: 'en_US' },
    { property: 'og:locale:alternate', content: 'id_ID' },
    {
      name: 'twitter:card',
      content: OG_IMAGE_URL ? 'summary_large_image' : 'summary',
    },
    { name: 'twitter:title', content: seo.title },
    { name: 'twitter:description', content: seo.description },
  ]

  if (OG_IMAGE_URL) {
    meta.push(
      { property: 'og:image', content: OG_IMAGE_URL },
      { property: 'og:image:alt', content: seo.title },
      { name: 'twitter:image', content: OG_IMAGE_URL },
      { name: 'twitter:image:alt', content: seo.title },
    )
  }

  return {
    meta,
    links: [{ rel: 'canonical', href: url }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(buildStructuredData(seo)),
      },
    ],
  }
}

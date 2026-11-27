/**
 * Portfolio content model — the typed shape every page reads from.
 *
 * DRAFT CONTENT FOR OWNER REVIEW. Every string in this file is a first-pass draft the owner will correct or approve
 * before launch. Only the project links, names and technology stacks are anchored on real, public artifacts; the prose,
 * roles, periods and the education row are drafts. Nothing here is copied from the retired site.
 */

import { SITE_URL } from '@/lib/site'

export type Project = {
  slug: string
  name: string
  summary: string
  role: string
  stack: readonly string[]
  links: { live?: string; code?: string }
  /** Real screenshot, when one exists. Only Reparin has one; the other rows are typographic. */
  image?: string
  /** Smaller sibling of `image`, used as the `srcset` candidate for narrow viewports. */
  imageSmall?: string
  /** Descriptive alt for `image`. In English like the rest of this file, and rendered as data. */
  imageAlt?: string
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'reparin',
    name: 'Reparin',
    summary:
      'A gadget-repair marketplace that pairs customers with vetted technicians and follows each repair from intake to done.',
    role: 'Creator & full-stack developer',
    stack: ['Next.js', 'TypeScript', 'Go', 'PostgreSQL', 'Tailwind CSS'],
    links: {
      live: 'https://reparin.my.id',
      code: 'https://github.com/hisyam99/reparin',
    },
    image: '/work/reparin-1600.png',
    imageSmall: '/work/reparin-800.png',
    imageAlt: 'The Reparin marketplace home page',
  },
  {
    slug: 'reparatech',
    name: 'Reparatech',
    summary:
      'The technician-side workspace behind Reparin: job intake, scheduling and repair status in one place.',
    role: 'Creator & full-stack developer',
    stack: ['Next.js', 'TypeScript', 'Go', 'Tailwind CSS'],
    links: {
      live: 'https://v2.reparin.my.id',
      code: 'https://github.com/hisyam99/reparatech',
    },
  },
  {
    slug: 'url-shortener',
    name: 'URL Shortener',
    summary:
      'A small, fast link shortener with a lightweight analytics view for the links it manages.',
    role: 'Creator',
    stack: ['Deno', 'Fresh', 'TypeScript', 'Deno KV'],
    links: { live: 'https://mil.kamil.my.id' },
  },
  {
    slug: 'portfolio',
    name: 'Portfolio',
    summary:
      'This site: a bilingual, statically prerendered portfolio built with TanStack Start and Tailwind CSS.',
    role: 'Creator',
    stack: ['TanStack Start', 'TypeScript', 'Tailwind CSS', 'Lingui'],
    links: {
      live: SITE_URL,
      code: 'https://github.com/hisyam99/hisyam99.github.io',
    },
  },
]

export type Experience = {
  org: string
  role: string
  period: string
  summary: string
  highlights: readonly string[]
}

export const EXPERIENCE: readonly Experience[] = [
  {
    org: 'Reparin',
    role: 'Creator & full-stack developer',
    period: '2024 — Present',
    summary:
      'Designing and running a repair marketplace end to end, from the customer-facing flow to the operator tooling.',
    highlights: [
      'Built the marketplace and its technician workspace (Reparatech) as one product.',
      'Own the stack, the data model and the deploy pipeline for both apps.',
    ],
  },
  {
    org: 'Reparatech',
    role: 'Creator & full-stack developer',
    period: '2025 — Present',
    summary:
      'The operations side of Reparin: intake, scheduling and repair tracking for technicians.',
    highlights: [
      'Shaped the scheduling and job-status model around real workshop flow.',
    ],
  },
  {
    org: 'Independent',
    role: 'Software engineer',
    period: '2023 — Present',
    summary:
      'Freelance and self-directed product work across web front ends, APIs and small infrastructure.',
    highlights: [
      'Take full-stack TypeScript and Go projects from an empty repository to production.',
      'Treat accessibility, i18n and performance as first-class from the first commit.',
    ],
  },
]

export type Education = {
  school: string
  program: string
  period: string
}

/** DRAFT: no verified education details yet — the owner replaces this placeholder row. */
export const EDUCATION: readonly Education[] = [
  {
    school: 'Add your school',
    program: 'Add your program',
    period: 'Add dates',
  },
]

export type SkillGroup = {
  group: string
  items: readonly string[]
}

export const SKILLS: readonly SkillGroup[] = [
  { group: 'Languages', items: ['TypeScript', 'Go', 'JavaScript', 'SQL'] },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'TanStack Start', 'Tailwind CSS'],
  },
  {
    group: 'Backend & data',
    items: ['Go', 'Deno', 'Node.js', 'PostgreSQL', 'Deno KV'],
  },
  { group: 'Tooling', items: ['Git', 'Bun', 'Rsbuild'] },
]

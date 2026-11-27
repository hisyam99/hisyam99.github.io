/**
 * Portfolio content model — the typed shape every page reads from.
 *
 * Owner-supplied content, taken from Muhammad Hisyam Kamil's CV. Prose is authored in English; the
 * Indonesian catalog covers UI chrome only, so these strings render as English data in both locales
 * (a recorded v1 ruling).
 */

import { SITE_URL } from '@/lib/site'

/** Two condensed paragraphs of the CV summary, in the owner's voice. */
export const ABOUT: readonly string[] = [
  'Software engineer with experience designing and developing end-to-end solutions across web, mobile, iOS, enterprise systems and AI-powered applications. I have built HRIS platforms, government digital services, accessibility-first apps and production products using modern frontend, backend, cloud and mobile technologies.',
  'Away from product work I stay close to the craft: Linux and DevOps tooling, Human-Centered Design and native iOS from Apple Developer Academy, and an international Scopus-indexed paper on adversarial robustness in medical imaging.',
]

export type Project = {
  slug: string
  name: string
  /** Short tag for the mono meta line, e.g. "enterprise · HR" or "iOS · accessibility". */
  kind: string
  /** Year shown in the meta line. */
  year: string
  summary: string
  role: string
  stack: readonly string[]
  links: { live?: string; code?: string }
  /** Marks the projects the home page and the top of /projects lead with. */
  featured?: boolean
  /** Real screenshot, when one exists; the rest are typographic rows. */
  image?: string
  /** Smaller sibling of `image`, used as the `srcset` candidate for narrow viewports. */
  imageSmall?: string
  /** Descriptive alt for `image`. English like the rest of this file. */
  imageAlt?: string
}

export const PROJECTS: readonly Project[] = [
  {
    slug: 'gihon-hris',
    name: 'Gihon HRIS Super App',
    kind: 'enterprise · HR platform',
    year: '2026',
    summary:
      'A human-resource information system for PT Gihon Telekomunikasi: leave management with multi-level approvals, biometric and offsite attendance, document control and bilingual (ID/EN) support across web and mobile.',
    role: 'Software engineer',
    stack: [
      'TypeScript',
      'React',
      'Next.js',
      'React Native (Expo)',
      'NestJS',
      'Golang',
      'MongoDB',
      'Redis',
      'ClickHouse',
      'AWS',
    ],
    links: {},
    featured: true,
    image: '/work/gihon-1600.png',
    imageSmall: '/work/gihon-800.png',
    imageAlt: 'The Gihon HRIS Super App dashboard',
  },
  {
    slug: 'ilab-admin',
    name: 'I-Lab Admin Panel',
    kind: 'web · internal tool',
    year: '2025',
    summary:
      'The admin dashboard for the Informatics Laboratory at Universitas Muhammadiyah Malang: laboratory, equipment and member management for day-to-day operations.',
    role: 'Frontend developer',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'Ant Design',
      'Tailwind CSS',
      'TanStack Query',
      'GraphQL',
    ],
    links: { live: 'https://ilab.my.id/admin/login' },
    featured: true,
    image: '/work/ilab-1600.png',
    imageSmall: '/work/ilab-800.png',
    imageAlt: 'The I-Lab admin panel sign-in page',
  },
  {
    slug: 'sidifa',
    name: 'SI-DIFA',
    kind: 'web · public health',
    year: '2025',
    summary:
      'A posyandu data platform for disability services with role-based flows: kader accounts verified by admins, schedules, IBK registration and day-to-day data entry.',
    role: 'Frontend developer',
    stack: ['Qwik', 'Tailwind CSS', 'daisyUI', 'xior', 'PWA', 'Bun', 'Docker'],
    links: {},
    featured: true,
    image: '/work/sidifa-1600.png',
    imageSmall: '/work/sidifa-800.png',
    imageAlt: 'The SI-DIFA landing page',
  },
  {
    slug: 'stella',
    name: 'Stella: Sign to Tell',
    kind: 'iOS · accessibility',
    year: '2026',
    summary:
      'An iOS app that teaches basic Indonesian Sign Language (BISINDO) through real-time hand-gesture recognition and interactive guidance, built with Human-Centered Design.',
    role: 'iOS developer',
    stack: ['Swift', 'SwiftUI', 'Core ML', 'Vision', 'AVFoundation'],
    links: {},
    featured: true,
  },
  {
    slug: 'bitebeat',
    name: 'BiteBeat',
    kind: 'iOS · music',
    year: '2026',
    summary:
      'A music companion for dining: personalised recommendations and Apple Music playback, built on reusable SwiftUI interfaces that follow the Human Interface Guidelines.',
    role: 'iOS developer',
    stack: ['SwiftUI', 'MusicKit'],
    links: {},
  },
  {
    slug: 'neomi-homestay',
    name: 'Neomi Homestay & Travel',
    kind: 'web · travel',
    year: '2025',
    summary:
      'A booking platform for homestays and tour packages around Malang, with dynamic listings, a consistent design system and performance-minded page loads.',
    role: 'Frontend developer',
    stack: ['Next.js', 'Tailwind CSS', 'daisyUI', 'axios'],
    links: {},
  },
  {
    slug: 'reparin-mobile',
    name: 'Reparin Mobile',
    kind: 'mobile · marketplace',
    year: '2024',
    summary:
      'The cross-platform companion to Reparin: technicians and customers on one app, with reactive state, secure auth and push notifications.',
    role: 'Mobile developer',
    stack: [
      'Flutter',
      'GetX',
      'Firebase Auth',
      'Cloud Firestore',
      'Firebase Cloud Messaging',
    ],
    links: {},
  },
  {
    slug: 'portfolio',
    name: 'This portfolio',
    kind: 'web · static',
    year: '2026',
    summary:
      'The site you are reading: a bilingual, statically prerendered portfolio on TanStack Start, with a hand-built monochrome design system.',
    role: 'Design & build',
    stack: [
      'TanStack Start',
      'TypeScript',
      'Tailwind CSS',
      'Lingui',
      'Rsbuild',
    ],
    links: {
      live: SITE_URL,
      code: 'https://github.com/hisyam99/hisyam99.github.io',
    },
  },
]

export type Experience = {
  org: string
  role: string
  /** e.g. "Jan 2026 — Sep 2026". */
  period: string
  /** e.g. "Remote · South Tangerang, Indonesia". */
  place: string
  summary: string
  highlights: readonly string[]
  stack?: readonly string[]
}

export const EXPERIENCE: readonly Experience[] = [
  {
    org: 'PT Gihon Telekomunikasi Indonesia Tbk',
    role: 'Software Engineer',
    period: 'Jan 2026 — Sep 2026',
    place: 'Remote · South Tangerang, Indonesia',
    summary:
      'Maintained and extended the Gihon HRIS Super App and shipped government digital services alongside a cross-functional team.',
    highlights: [
      'Built an end-to-end leave management system: requests, multi-level approval workflows by job-level hierarchy, and mixed paid/unpaid leave.',
      'Implemented biometric attendance, offsite attendance with GPS and selfie verification, and daily/monthly summary exports.',
      'Delivered bilingual (Indonesian and English) support across the HRIS core and mobile apps.',
      'Built the complete frontend for the Diskominfo Boyolali citizen-reporting platform from scratch, including an AI classification dashboard with statistics and charts.',
      'Resolved production bugs across Satu Sehat Boyolali and the Diskominfo Boyolali platform.',
    ],
    stack: [
      'TypeScript',
      'React',
      'Next.js',
      'React Native (Expo)',
      'NestJS',
      'Golang',
      'MongoDB',
      'Redis',
      'ClickHouse',
      'AWS',
      'OAuth 2.0',
    ],
  },
  {
    org: 'Informatics Laboratory UMM',
    role: 'Member of Information System',
    period: 'Jan 2025 — Feb 2026',
    place: 'On-site · Malang, Indonesia',
    summary:
      'Maintained and improved the laboratory’s internal systems, including the frontend of the Laboratory Management System 2.0 admin dashboard.',
    highlights: [
      'Delivered bug fixes and new features to the Sevenman laboratory management website.',
      'Designed and built the dashboard frontend, improving usability for internal administrative workflows.',
      'Supported deployment and operational maintenance of the laboratory applications.',
    ],
  },
  {
    org: 'Dreams Studio',
    role: 'Fullstack Developer',
    period: 'Jul 2024 — Mar 2025',
    place: 'Remote · Batam, Indonesia',
    summary:
      'Built a merchant social platform for Grand Mall Batam, where each merchant manages their own posts.',
    highlights: [
      'Implemented real-time communication with a WebSocket backend on Deno and Bun.',
      'Integrated the web client with a Unity application.',
      'Shipped responsive, performant frontends with React, Next.js and Preact/Fresh.',
    ],
    stack: ['React', 'Next.js', 'Preact', 'Fresh', 'Deno', 'Bun'],
  },
  {
    org: 'INFOKOM UMM',
    role: 'Member of Computer Security Incident Response Team',
    period: 'Dec 2023 — Mar 2024',
    place: 'On-site · Malang, Indonesia',
    summary:
      'Network security monitoring and monthly threat intelligence for the faculty network.',
    highlights: [
      'Monitored network traffic with Palo Alto firewall systems.',
      'Produced and presented monthly threat-intelligence reports for security awareness.',
    ],
  },
]

export type Education = {
  school: string
  program: string
  period: string
  place: string
  /** Optional competency bullets. */
  notes?: readonly string[]
}

export const EDUCATION: readonly Education[] = [
  {
    school: 'Apple Developer Academy @ UC, Jakarta',
    program: 'Junior Learner',
    period: 'Mar 2026 — Dec 2026',
    place: 'Central Jakarta, Indonesia',
    notes: [
      'Built multiple iOS apps from concept to TestFlight with SwiftUI and Apple frameworks.',
      'Integrated Core ML, Vision, Speech, MusicKit, AVFoundation, PencilKit and RealityKit.',
      'Applied design thinking, Dynamic Type and WCAG accessibility across projects.',
      'Ran user interviews, concept testing and usability testing to validate decisions.',
    ],
  },
  {
    school: 'Universitas Muhammadiyah Malang',
    program: 'Bachelor of Computer Science · GPA 3.93/4.00',
    period: 'Sep 2022 — Aug 2026',
    place: 'Malang, Indonesia',
  },
]

export type Organization = {
  name: string
  role: string
  period: string
}

export const ORGANIZATIONS: readonly Organization[] = [
  {
    name: 'LSO Kaliber',
    role: 'Member of Information and Communication Division',
    period: 'Dec 2023 — Nov 2024',
  },
]

export type Publication = {
  title: string
  venue: string
  /** e.g. "Scopus Q3 · April 2026". */
  meta: string
  authors: string
  doi: string
  summary: string
}

export const PUBLICATIONS: readonly Publication[] = [
  {
    title:
      'Robustness Under Attack: Assessing Adversarial Fragility in Deep Learning Models for COVID-19 Radiography Prediction',
    venue:
      'Journal of Electronics, Electromedical Engineering, and Medical Informatics',
    meta: 'Scopus Q3 · JEEEMI Vol 8 No 2 · April 2026',
    authors: 'M. H. Kamil, E. P. T. Farma, S. Basuki',
    doi: 'https://doi.org/10.35882/jeeemi.v8i2.1506',
    summary:
      'Adversarial robustness evaluation of deep-learning models for COVID-19 chest radiography: a PGD attack at ε = 0.1/255 dropped accuracy from 95.42% to 25.32%, with Grad-CAM showing the model’s attention shifting from lung regions to background noise.',
  },
]

export type SkillGroup = {
  group: string
  items: readonly string[]
}

export const SKILLS: readonly SkillGroup[] = [
  {
    group: 'Languages',
    items: [
      'TypeScript',
      'JavaScript',
      'Swift',
      'Go',
      'Dart',
      'C',
      'C++',
      'SQL',
    ],
  },
  {
    group: 'Frontend',
    items: [
      'React',
      'Next.js',
      'Qwik',
      'Preact',
      'SwiftUI',
      'Tailwind CSS',
      'shadcn/ui',
      'daisyUI',
      'Svelte',
    ],
  },
  {
    group: 'Backend',
    items: ['NestJS', 'Deno', 'Laravel', 'Prisma', 'REST API'],
  },
  {
    group: 'Mobile',
    items: ['SwiftUI', 'UIKit', 'Flutter', 'React Native (Expo)'],
  },
  {
    group: 'AI & vision',
    items: [
      'Core ML',
      'Vision',
      'Foundation Models',
      'Speech',
      'AVFoundation',
      'Ollama',
      'RapidMLX',
    ],
  },
  {
    group: 'Data',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Cloud Firestore'],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      'AWS (ECS, Amplify, CodePipeline, CodeBuild)',
      'Docker',
      'Podman',
      'Nginx',
      'Portainer',
      'Proxmox',
      'GitHub Actions',
      'GitLab CI/CD',
    ],
  },
  {
    group: 'Tools & design',
    items: [
      'Zed',
      'Xcode',
      'Figma',
      'Sketch',
      'Bun',
      'Vercel',
      'Postman',
      'Apidog',
    ],
  },
  {
    group: 'Environment',
    items: ['Linux (Arch, Fedora)', 'macOS', 'Windows'],
  },
]

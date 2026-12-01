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
  'Software engineer with experience building and maintaining web, mobile and enterprise applications across product teams and client projects. I have delivered HRIS workflows and government-service interfaces, developed native iOS applications, and contributed to backend integrations, testing and cloud deployments.',
  'I work hands-on with AWS, Docker and Linux-based VPS operations — pm2, Nginx, Cloudflare and automated deploy workflows — and I care most about improving build, release and development processes. My research on adversarial robustness in medical-image classification is published in a Scopus-indexed journal.',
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
    slug: 'aduan-boyolali',
    name: 'Aduan Boyolali',
    kind: 'web · public service',
    year: '2026',
    summary:
      'A citizen-reporting platform for the Boyolali regency government: residents send a report from a public form, an LLM classifies it and routes it to the right regional agency, and staff work the queue from an admin portal.',
    role: 'Frontend developer',
    stack: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS', 'Bun'],
    links: {},
    featured: true,
    image: '/work/boyolali-1600.png',
    imageSmall: '/work/boyolali-800.png',
    imageAlt: 'The Aduan Boyolali public report form',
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
      'Docker',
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
      'A Posyandu data platform for disability services, built frontend-first with role-based flows — kader accounts verified by admins, schedules, IBK registration and day-to-day data entry — and packaged for Android and iOS.',
    role: 'Frontend & mobile developer',
    stack: [
      'Qwik',
      'TypeScript',
      'Tailwind CSS',
      'daisyUI',
      'Capacitor',
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'Docker',
      'PWA',
      'Bun',
    ],
    links: {},
    featured: true,
    image: '/work/sidifa-1600.png',
    imageSmall: '/work/sidifa-800.png',
    imageAlt: 'The SI-DIFA landing page',
  },
  {
    slug: 'neomi-homestay',
    name: 'Neomi Homestay & Travel',
    kind: 'web · travel',
    year: '2025',
    summary:
      'A booking site for homestays and tour packages around Malang and East Java: dynamic listings, a consistent design system and performance-minded pages.',
    role: 'Frontend developer',
    stack: ['Next.js', 'Tailwind CSS', 'daisyUI', 'axios'],
    links: { live: 'https://www.neomitraveljava.com' },
    featured: true,
    image: '/work/neomi-1600.png',
    imageSmall: '/work/neomi-800.png',
    imageAlt: 'The Neomi Homestay & Travel home page',
  },
  {
    slug: 'arrrive',
    name: 'ARrive: Scan to Go',
    kind: 'iOS · accessibility',
    year: '2026',
    summary:
      'Indoor augmented-reality navigation for Sudirman transit station: marker-based position calibration, animated AR wayfinding and a live 3D mini-map. Presented to transportation and smart-city stakeholders, including PT MRT Jakarta, PT LRT Jakarta and Jakarta Smart City.',
    role: 'iOS developer',
    stack: [
      'Swift',
      'SwiftUI',
      'ARKit',
      'RealityKit',
      'Core ML',
      'CoreLocation',
      'Swift Testing',
    ],
    links: {},
  },
  {
    slug: 'patra',
    name: 'PATRA: Radar Tani Desa',
    kind: 'iOS · AI',
    year: '2026',
    summary:
      'An AI-assisted crop-disease early-warning platform built for the KEMENKOP Digital Expo 2026 hackathon: an iOS client over a FastAPI backend that calls Google Gemini to diagnose crop disease from images.',
    role: 'iOS & backend developer',
    stack: [
      'SwiftUI',
      'MapKit',
      'CoreLocation',
      'AVFoundation',
      'FastAPI',
      'SQLAlchemy',
      'JWT',
      'PostgreSQL',
      'Google Gemini',
    ],
    links: {},
  },
  {
    slug: 'stella',
    name: 'Stella: Sign to Tell',
    kind: 'iOS · accessibility',
    year: '2026',
    summary:
      'A BISINDO learning app with camera-based hand-gesture recognition and immediate visual feedback, running entirely on-device with machine learning and computer vision.',
    role: 'iOS developer',
    stack: ['Swift', 'SwiftUI', 'Core ML', 'Vision', 'AVFoundation', 'Speech'],
    links: {},
  },
  {
    slug: 'spacesheep',
    name: 'SpaceSheep',
    kind: 'game · accessibility',
    year: '2026',
    summary:
      'An accessible cooperative multiplayer game: head-tracking controls, alternative control configurations, captions, haptics, high contrast and reduced-motion options — plus the project site and Unity build/release support for Android and iOS.',
    role: 'Game ideation & web developer',
    stack: [
      'TypeScript',
      'TanStack Start',
      'Cloudflare Pages',
      'Git',
      'GitHub',
      'Unity',
    ],
    links: {},
  },
  {
    slug: 'bitebeat',
    name: 'BiteBeat',
    kind: 'iOS · music',
    year: '2026',
    summary:
      'A music companion for dining: food recommendations drawn from recently played Apple Music content, with MusicKit and Apple on-device Foundation Models behind a SwiftUI interface.',
    role: 'iOS developer',
    stack: ['Swift', 'SwiftUI', 'MusicKit', 'Foundation Models'],
    links: {},
  },
  {
    slug: 'pai-time',
    name: 'Pai Time',
    kind: 'mobile · DevOps',
    year: '2026',
    summary:
      'A local-first time-tracking app where I owned deployment: a container-free production setup on an Arch Linux VPS with pm2 and an outbound-only Cloudflare Tunnel, Supabase Postgres with session pooling and embedded migrations, Redis rate limiting, and an Expo EAS TestFlight release workflow.',
    role: 'Deployment engineer',
    stack: [
      'TypeScript',
      'React Native (Expo)',
      'Go (Gin)',
      'PostgreSQL (Supabase)',
      'Redis',
      'pm2',
      'Cloudflare Tunnel',
      'EAS',
    ],
    links: {},
  },
  {
    slug: 'minerail',
    name: 'MineRail',
    kind: 'game · web',
    year: '2026',
    summary:
      'A game concept and its project website: core mechanics and intended player experience, with the site built on TanStack Start and deployed on Vercel.',
    role: 'Game ideation & web developer',
    stack: ['TypeScript', 'TanStack Start', 'Vercel', 'Git', 'GitHub'],
    links: {},
  },
  {
    slug: 'chicken-farm',
    name: 'Chicken Farm Supply Chain',
    kind: 'AI · simulation',
    year: '2026',
    summary:
      'An academic multi-agent simulation that monitors a poultry supply chain, comparing rule-based and LLM-based decision engines.',
    role: 'Developer',
    stack: ['Python', 'Multi-agent systems', 'LLM integration'],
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
      'Worked across the team’s HRIS and public-sector products — maintaining what was live and contributing features to new ones.',
    highlights: [
      'Contributed to the leave-management workflow: requests, multi-level approvals by job level, mixed paid/unpaid leave, balance accrual and deductions, and period-filtered exports.',
      'Implemented biometric and off-site attendance (GPS and selfie verification) with its approval flow, plus attendance summaries.',
      'Added Indonesian and English support across the HRIS web and mobile apps, and improved document management.',
      'Built the frontend of the Diskominfo Boyolali citizen-reporting platform — dashboards, AI-assisted report classification, and OPD assignment and management — and worked on Satu Sehat Boyolali.',
      'Fixed production bugs across the web and mobile products and supported staging deployments on AWS.',
    ],
    stack: [
      'TypeScript',
      'React',
      'React Native (Expo)',
      'NestJS',
      'MySQL',
      'Redis',
      'Docker',
      'AWS (ECS, SQS, S3, Amplify)',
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
      'Worked with laboratory assistants to turn operational needs into system improvements.',
      'Supported application deployment and maintenance.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Docker', 'GraphQL'],
  },
  {
    org: 'Dreams Studio',
    role: 'Full-Stack Developer',
    period: 'Jul 2024 — Mar 2025',
    place: 'Remote · Batam, Indonesia',
    summary:
      'Built a merchant content-management platform for Grand Mall Batam, where each merchant manages their own posts.',
    highlights: [
      'Developed the platform with Next.js, Prisma and Supabase.',
      'Built a Deno WebSocket service and integrated the web client with a Unity application.',
    ],
    stack: [
      'Next.js',
      'Prisma',
      'Supabase',
      'Deno',
      'WebSocket',
      'Unity integration',
    ],
  },
  {
    org: 'INFOKOM UMM',
    role: 'CSIRT Intern',
    period: 'Dec 2023 — Mar 2024',
    place: 'On-site · Malang, Indonesia',
    summary:
      'Network security monitoring and monthly threat intelligence for the faculty network.',
    highlights: [
      'Monitored network traffic and security events with Palo Alto firewall systems.',
      'Prepared monthly threat-intelligence reports for security awareness and incident prevention.',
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
      'Integrated Core ML, Vision, Speech, MusicKit, AVFoundation and RealityKit.',
      'Applied Human-Centered Design, user research, prototyping, usability testing and accessibility in rotating multidisciplinary teams.',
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
    name: 'LSO Kaliber, Universitas Muhammadiyah Malang',
    role: 'Member, Information & Communication Division',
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
      'Python',
      'SQL',
      'C',
      'C++',
    ],
  },
  {
    group: 'Frameworks and platforms',
    items: [
      'React',
      'Next.js',
      'TanStack Start',
      'Qwik',
      'NestJS',
      'FastAPI',
      'Deno',
      'Go (Gin, Gorilla Mux)',
      'Prisma',
      'TypeORM',
      'SwiftUI',
      'UIKit',
      'React Native (Expo)',
      'Flutter',
      'Capacitor',
    ],
  },
  {
    group: 'Apple frameworks',
    items: [
      'ARKit',
      'RealityKit',
      'Core ML',
      'Vision',
      'CoreLocation',
      'MapKit',
      'MusicKit',
      'AVFoundation',
      'Speech',
      'Foundation Models',
    ],
  },
  {
    group: 'Data and cloud',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'Supabase',
      'Firebase',
      'ClickHouse',
      'AWS (ECS, SQS, S3)',
    ],
  },
  {
    group: 'DevOps and tooling',
    items: [
      'Docker',
      'Nginx',
      'pm2',
      'Cloudflare (Tunnel, Pages)',
      'Vercel',
      'Git',
      'GitHub',
      'GitHub Actions',
      'GitLab CI',
      'Bitbucket Pipelines',
    ],
  },
  {
    group: 'Design and editors',
    items: ['Figma', 'Sketch', 'Xcode', 'Zed', 'Postman', 'Apidog'],
  },
  {
    group: 'Environment',
    items: ['Linux (Arch, Fedora, Debian)', 'macOS', 'Windows'],
  },
  {
    group: 'Professional skills',
    items: [
      'Cross-functional collaboration',
      'Problem solving',
      'System troubleshooting',
      'Technical documentation',
      'Technical communication',
      'Adaptability',
    ],
  },
]

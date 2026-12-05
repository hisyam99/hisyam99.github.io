/**
 * Portfolio content model — the typed shape every page reads from.
 *
 * Owner-supplied content, taken from Muhammad Hisyam Kamil's CV (ATS CV V8, December 2026). Prose is authored in
 * English; the Indonesian catalog covers UI chrome only, so these strings render as English data in both locales
 * (a recorded v1 ruling).
 */

import { SITE_URL } from '@/lib/site'

/** Two condensed paragraphs of the CV summary, in the owner's voice. */
export const ABOUT: readonly string[] = [
  'Software engineer with experience building and maintaining web, mobile and enterprise applications across product teams and client projects. I have delivered HRIS workflows and government-service interfaces, developed native iOS applications, and contributed to backend integrations, testing and cloud deployments.',
  'I work hands-on with AWS, Docker, Linux-based VPS operations, pm2 and automated web deployment workflows, and I take a particular interest in improving build, release and development processes. My research on adversarial robustness in medical-image classification is published in a Scopus-indexed journal.',
]

/** One real screenshot. Paths point at the WebP files in `public/work/`; `width`/`height` are the larger file's. */
export type Shot = {
  /** The largest file, also the plain `src`. */
  src: string
  /** Every width on disk, smallest first: the `srcset` candidates. */
  srcSet: readonly { src: string; width: number }[]
  width: number
  height: number
  /** Descriptive alt text. English, like the rest of this file. */
  alt: string
}

/**
 * How a project's screenshots are presented: a framed browser capture, a landscape phone capture, or a row of
 * portrait phone screens.
 */
export type ProjectMedia =
  | {
      kind: 'browser'
      shot: Shot
      /** Shown in the frame's address bar. */ address?: string
    }
  | { kind: 'landscape'; shot: Shot }
  | { kind: 'phones'; shots: readonly Shot[] }

export type Project = {
  slug: string
  name: string
  /** Short tag for the meta line, e.g. "web · public service" or "iOS · accessibility". */
  kind: string
  /** Four-digit year, used for sorting and the compact meta line. */
  year: string
  /** The CV's period, e.g. "Oct — Nov 2026". */
  period: string
  /** How the work was done: team project, hackathon, client work… */
  context: string
  summary: string
  role: string
  stack: readonly string[]
  links: { live?: string; code?: string }
  media?: ProjectMedia
}

/**
 * A WebP capture from `public/work/`, one file per width (`<name>-<width>.webp`). `width`/`height` are the largest
 * file's; `widths` lists every file, smallest first, so the browser can pick the one that fits the frame.
 */
function shot(
  name: string,
  alt: string,
  size: { width: number; height: number; widths: readonly number[] },
): Shot {
  return {
    src: `/work/${name}-${size.width}.webp`,
    srcSet: size.widths.map((width) => ({
      src: `/work/${name}-${width}.webp`,
      width,
    })),
    width: size.width,
    height: size.height,
    alt,
  }
}

/** Portrait phone screens: 200w for a phone-sized frame on a phone, 360w and 720w for larger and denser screens. */
const PHONE = { width: 720, height: 1565, widths: [200, 360, 720] }
/** Browser and landscape captures: 600w fills a phone's column, 800w and 1600w the desktop one. */
const WIDE = [600, 800, 1600]
const BROWSER = { width: 1600, height: 1000, widths: WIDE }

/** Every project, most recent first. The home page's selection is `FEATURED_PROJECTS` below. */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'spacesheep',
    name: 'SpaceSheep',
    kind: 'game · accessibility',
    year: '2026',
    period: 'Oct — Nov 2026',
    context: 'Team project',
    summary:
      'An accessible cooperative multiplayer game. I worked on the concept and the accessibility design — head tracking, alternative controls, captions, haptics, high contrast and reduced motion — built the project site on TanStack Start with Cloudflare Pages dev and main deployments (it scores 100 in all four PageSpeed categories), and helped prepare the Unity Android release.',
    role: 'Game ideation & web developer',
    stack: [
      'TypeScript',
      'TanStack Start',
      'Cloudflare Pages',
      'Git',
      'GitHub',
      'Unity',
    ],
    links: { live: 'https://spacesheep.my.id' },
    media: {
      kind: 'landscape',
      shot: shot(
        'spacesheep-a11y',
        'SpaceSheep running on an iPhone in landscape, with its in-game accessibility menu open: appearance, contrast, readability font, reduced motion, captions and audio direction cues',
        { width: 1600, height: 737, widths: WIDE },
      ),
    },
  },
  {
    slug: 'minerail',
    name: 'MineRail',
    kind: 'game · web',
    year: '2026',
    period: 'Sep — Oct 2026',
    context: 'Team project',
    summary:
      'A cozy rail-building puzzle game for iPhone. I contributed to the concept, the core mechanics and the intended player experience, and built the project website on TanStack Start with separate development and production deployments on Vercel.',
    role: 'Game ideation & web developer',
    stack: ['TypeScript', 'TanStack Start', 'Vercel', 'Git', 'GitHub'],
    links: { live: 'https://minerail.my.id' },
    media: {
      kind: 'browser',
      address: 'minerail.my.id',
      shot: shot(
        'minerail-site',
        'The MineRail website: “Lay the rails. Rescue the miners.” beside an iPhone showing a level in play',
        { width: 1600, height: 933, widths: WIDE },
      ),
    },
  },
  {
    slug: 'arrive',
    name: 'ARrive: Scan to Go',
    kind: 'iOS · AR navigation',
    year: '2026',
    period: 'Aug — Sep 2026',
    context: 'Team project',
    summary:
      'Indoor augmented-reality navigation for Sudirman Station: marker-based calibration, animated AR wayfinding and a live 3D mini-map, on native Apple frameworks with no third-party dependencies, about 200 Swift Testing cases and SwiftLint/SwiftFormat checks. Presented to PT MRT Jakarta, PT LRT Jakarta and Jakarta Smart City.',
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
    media: {
      kind: 'phones',
      shots: [
        shot(
          'arrive-destination',
          'ARrive destination sheet for Gate LRT at Sudirman Station, with the walking time and a Start button',
          PHONE,
        ),
        shot(
          'arrive-wayfinding',
          'ARrive AR wayfinding: chevrons on the floor leading 27.4 metres towards the platform',
          PHONE,
        ),
        shot(
          'arrive-calibrate',
          'ARrive calibration screen asking the user to point the camera at a station sign',
          PHONE,
        ),
      ],
    },
  },
  {
    slug: 'aduan-boyolali',
    name: 'Aduan Boyolali',
    kind: 'web · public service',
    year: '2026',
    period: '2026',
    context: 'Client work at PT Gihon Telekomunikasi Indonesia',
    summary:
      'A citizen-reporting platform for the Boyolali regency government (Diskominfo Boyolali): residents send a report from a public form, AI-assisted classification routes it to the right regional agency (OPD), and staff work the queue from an admin portal with dashboards.',
    role: 'Frontend developer',
    stack: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS', 'Bun'],
    links: {},
    media: {
      kind: 'browser',
      shot: shot('boyolali', 'The Aduan Boyolali public report form', BROWSER),
    },
  },
  {
    slug: 'patra',
    name: 'PATRA: Radar Tani Desa',
    kind: 'iOS · AI',
    year: '2026',
    period: 'Jul 2026',
    context: 'KEMENKOP Digital Expo 2026 Hackathon',
    summary:
      'An AI-assisted crop-disease early-warning platform: an iOS client with maps and camera capture over a FastAPI backend, where I contributed the Google Gemini integration for image-based diagnosis.',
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
    period: 'Jul 2026',
    context: 'Team project',
    summary:
      'An accessibility-focused app for learning BISINDO (Indonesian Sign Language): camera-based hand-gesture recognition with immediate visual feedback, running on-device with machine learning and computer vision.',
    role: 'iOS developer',
    stack: ['Swift', 'SwiftUI', 'Core ML', 'Vision', 'AVFoundation', 'Speech'],
    links: {},
    media: {
      kind: 'phones',
      shots: [
        shot(
          'stella-welcome',
          'Stella welcome screen: “Selamat Datang di Stella: Sign to Tell”',
          PHONE,
        ),
        shot(
          'stella-practice',
          'Stella practice screen: an example video of the sign for “Maaf” (sorry) above the live camera panel',
          PHONE,
        ),
        shot(
          'stella-settings',
          'Stella settings: onboarding toggle, app language, camera permission and the team page',
          PHONE,
        ),
      ],
    },
  },
  {
    slug: 'bitebeat',
    name: 'BiteBeat',
    kind: 'iOS · music',
    year: '2026',
    period: 'Apr 2026',
    context: 'Team project',
    summary:
      'A native iOS app that recommends food from what you have recently played on Apple Music, using MusicKit and Apple’s on-device Foundation Models behind a SwiftUI interface.',
    role: 'iOS developer',
    stack: ['Swift', 'SwiftUI', 'MusicKit', 'Foundation Models'],
    links: {},
    media: {
      kind: 'phones',
      shots: [
        shot(
          'bitebeat-connect',
          'BiteBeat asking for access to Apple Music',
          PHONE,
        ),
        shot(
          'bitebeat-home',
          'BiteBeat home: the default playlist and an “Analyze My Mood” button',
          PHONE,
        ),
        shot(
          'bitebeat-analyzing',
          'BiteBeat analysing the listening vibe with Apple Intelligence after finding 50 nearby restaurants',
          PHONE,
        ),
      ],
    },
  },
  {
    slug: 'chicken-farm',
    name: 'Chicken Farm Supply Chain',
    kind: 'AI · simulation',
    year: '2026',
    period: 'Feb 2026',
    context: 'Academic project',
    summary:
      'A multi-agent simulation that monitors a poultry supply chain, with rule-based and LLM-based decision engines side by side.',
    role: 'Developer',
    stack: ['Python', 'Multi-agent systems', 'LLM integration'],
    links: {},
  },
  {
    slug: 'ilab-admin',
    name: 'I-Lab Admin Panel',
    kind: 'web · internal tool',
    year: '2025',
    period: '2025',
    context: 'Informatics Laboratory, Universitas Muhammadiyah Malang',
    summary:
      'The admin dashboard for Laboratory Management System 2.0 at the Informatics Laboratory, Universitas Muhammadiyah Malang: laboratory, equipment and member management for day-to-day operations.',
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
    media: {
      kind: 'browser',
      address: 'ilab.my.id/admin',
      shot: shot('ilab', 'The I-Lab admin panel sign-in page', BROWSER),
    },
  },
  {
    slug: 'sidifa',
    name: 'SI-DIFA',
    kind: 'web · public health',
    year: '2025',
    period: 'Jul 2025',
    context: 'Project-based',
    summary:
      'A Posyandu data platform for disability services. I built the Qwik SSR/SSG frontend — kader accounts verified by admins, schedules, registration and day-to-day data entry — packaged it for Android and iOS with Capacitor, and wired typed API requests to a NestJS, TypeORM and PostgreSQL backend deployed with Docker.',
    role: 'Frontend & mobile developer',
    stack: [
      'Qwik',
      'TypeScript',
      'Capacitor',
      'Tailwind CSS',
      'daisyUI',
      'NestJS',
      'TypeORM',
      'PostgreSQL',
      'Docker',
      'PWA',
    ],
    links: {},
    media: {
      kind: 'browser',
      shot: shot('sidifa', 'The SI-DIFA landing page', {
        width: 1600,
        height: 863,
        widths: WIDE,
      }),
    },
  },
  {
    slug: 'neomi-homestay',
    name: 'Neomi Homestay Tour & Travel',
    kind: 'web · travel',
    year: '2025',
    period: 'May 2025',
    context: 'Project-based',
    summary:
      'A responsive booking frontend for homestays and tour packages around Malang and East Java, integrated with backend APIs for accommodation listings and bookings.',
    role: 'Frontend developer',
    stack: ['Next.js', 'Tailwind CSS', 'daisyUI', 'Axios'],
    links: { live: 'https://www.neomitraveljava.com' },
    media: {
      kind: 'browser',
      address: 'neomitraveljava.com',
      shot: shot(
        'neomi',
        'The Neomi Homestay Tour & Travel home page',
        BROWSER,
      ),
    },
  },
  {
    slug: 'reparin',
    name: 'Reparin',
    kind: 'web & mobile · marketplace',
    year: '2024',
    period: 'May — Dec 2024',
    context: 'Project-based',
    summary:
      'A customer–technician service platform on the web and on mobile: a Go REST API over MongoDB with authentication, hashed credentials and middleware, a Next.js web client, and a Flutter app on Firebase Authentication, Firestore and Cloud Messaging.',
    role: 'Full-stack developer',
    stack: [
      'Go (Gorilla Mux)',
      'MongoDB',
      'Next.js',
      'Tailwind CSS',
      'WebSocket',
      'Flutter',
      'Firebase',
    ],
    links: {},
    media: {
      kind: 'phones',
      shots: [
        shot(
          'reparin-home',
          'Reparin mobile home: service categories and popular repair services nearby',
          { width: 324, height: 720, widths: [200, 324] },
        ),
        shot(
          'reparin-bookings',
          'Reparin mobile bookings list with a pending repair order',
          { width: 324, height: 720, widths: [200, 324] },
        ),
      ],
    },
  },
  {
    slug: 'portfolio',
    name: 'This portfolio',
    kind: 'web · static',
    year: '2026',
    period: '2026',
    context: 'Personal',
    summary:
      'The site you are reading: a bilingual, statically prerendered portfolio on TanStack Start with a hand-built monochrome design system, deployed as plain files with per-route SEO.',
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

/** The home page's selection, in the order it is shown: browser, phones and landscape captures alternate. */
const FEATURED_SLUGS = [
  'aduan-boyolali',
  'arrive',
  'ilab-admin',
  'spacesheep',
  'minerail',
  'stella',
] as const

export const FEATURED_PROJECTS: readonly Project[] = FEATURED_SLUGS.map(
  (slug) => {
    const project = PROJECTS.find((candidate) => candidate.slug === slug)
    if (!project) throw new Error(`Unknown featured project: ${slug}`)
    return project
  },
)

export type Experience = {
  org: string
  /** The outsourcing company the contract ran through, when there was one. */
  via?: string
  role: string
  /** e.g. "Jan 2026 — Jun 2026". */
  period: string
  /** e.g. "Remote · South Tangerang, Indonesia". */
  place: string
  summary?: string
  /** One line for the home page's compact timeline, when the summary alone would repeat a neighbouring entry. */
  brief?: string
  highlights: readonly string[]
  stack?: readonly string[]
}

export const EXPERIENCE: readonly Experience[] = [
  {
    org: 'PT Gihon Telekomunikasi Indonesia Tbk',
    via: 'PT Kencana Satu Nuswapada',
    role: 'Software Engineer · Full-time (PKWT)',
    period: 'Jun 2026 — Sep 2026',
    place: 'Remote · South Tangerang, Indonesia',
    summary:
      'Delivered features and maintenance for the Gihon HRIS product and related client applications.',
    brief:
      'Bilingual support and document management for the Gihon HRIS, the Satu Sehat Boyolali and Diskominfo Boyolali citizen-reporting frontends, and staging deployments on AWS.',
    highlights: [
      'Continued the Gihon HRIS work, adding Indonesian/English support and document-management improvements.',
      'Contributed to Satu Sehat Boyolali and the Diskominfo Boyolali citizen-reporting frontend, including dashboards, AI-assisted report classification, and OPD assignment and management.',
      'Supported staging deployments on AWS and maintained the web and mobile applications.',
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
    org: 'PT Gihon Telekomunikasi Indonesia Tbk',
    via: 'PT Anugerah Creative Nusantara',
    role: 'Software Engineer · Full-time (PKWT)',
    period: 'Jan 2026 — Jun 2026',
    place: 'Remote · South Tangerang, Indonesia',
    summary:
      'Delivered features and maintenance for the Gihon HRIS product and related client applications.',
    brief:
      'Leave management with multi-level approvals, biometric and GPS-and-selfie attendance, and production support for the enterprise HRIS on web and mobile.',
    highlights: [
      'Maintained an enterprise HRIS across web and mobile, resolving production issues and supporting first-stage releases.',
      'Implemented leave-management workflows covering multi-level approvals by job level, paid and unpaid leave, balance accrual and deductions, and period-filtered exports.',
      'Delivered biometric attendance integration and GPS-and-selfie off-site attendance with approval, plus attendance summaries.',
      'Integrated backend services and debugged the web and mobile applications.',
    ],
    stack: [
      'TypeScript',
      'React',
      'React Native (Expo)',
      'NestJS',
      'MySQL',
      'Redis',
    ],
  },
  {
    org: 'Informatics Laboratory, Universitas Muhammadiyah Malang',
    role: 'Member of Information Systems · Part-time',
    period: 'Jan 2025 — Feb 2026',
    place: 'On-site · Malang, Indonesia',
    summary:
      'Maintained the laboratory’s platform and built the admin dashboard for Laboratory Management System 2.0.',
    highlights: [
      'Maintained the Sevenman laboratory-management platform, resolving bugs and improving application stability; developed the frontend of the Laboratory Management System 2.0 admin dashboard using Next.js and TypeScript.',
      'Worked with laboratory assistants to translate operational needs into system improvements and supported application deployment and maintenance.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Docker', 'GraphQL'],
  },
  {
    org: 'Dreams Studio',
    role: 'Full-Stack Developer · Part-time',
    period: 'Jul 2024 — Mar 2025',
    place: 'Remote · Batam, Indonesia',
    summary:
      'Built a merchant content-management platform for Grand Mall Batam, where each merchant manages their own posts.',
    highlights: [
      'Developed a merchant content-management platform for Grand Mall Batam using Next.js, Prisma and Supabase, enabling merchants to create and manage posts; built a Deno WebSocket service integrated with a Unity application.',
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
    org: 'INFOKOM, Universitas Muhammadiyah Malang',
    role: 'CSIRT Intern · Internship',
    period: 'Dec 2023 — Mar 2024',
    place: 'On-site · Malang, Indonesia',
    summary:
      'Network security monitoring and monthly threat intelligence for the university network.',
    highlights: [
      'Monitored network traffic and security events using Palo Alto firewalls and prepared monthly threat-intelligence reports for security awareness and incident prevention.',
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
    period: 'Mar 2026 — Dec 2026 (expected)',
    place: 'Jakarta, Indonesia',
    notes: [
      'An Apple-funded, intensive programme using Challenge-Based Learning across Swift and the Apple ecosystem, UI/UX design, AI and professional skills; developed multiple iOS apps from concept to TestFlight.',
      'Applied Human-Centered Design, user research, prototyping, usability testing and accessibility while collaborating in rotating multidisciplinary teams.',
    ],
  },
  {
    school: 'Universitas Muhammadiyah Malang',
    program: 'Bachelor of Computer Science · GPA 3.93/4.00',
    period: 'Sep 2022 — Aug 2026',
    place: 'Malang, Indonesia',
  },
]

/** What I am doing right now, shown in the hero and the about preview: the Academy cohort. */
export const NOW = {
  place: 'Apple Developer Academy @ UC, Jakarta',
  detail: 'Junior Learner, until Dec 2026',
} as const

/** The three things I would say I do, for the about preview. Taken from the CV's technical competencies. */
export const FOCUS: readonly string[] = [
  'Full-stack web',
  'Native iOS',
  'Deployment and release',
]

export type Organization = {
  name: string
  role: string
  period: string
  summary?: string
}

export const ORGANIZATIONS: readonly Organization[] = [
  {
    name: 'LSO Kaliber, Universitas Muhammadiyah Malang',
    role: 'Member, Information & Communication Division',
    period: 'Dec 2023 — Nov 2024',
    summary:
      'Supported communications, announcements, documentation and publicity for a student organization focused on Linux, computer networking and ethical security.',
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
  /** The headline result, drawn as two area-true circles on the home page. */
  result: {
    /** Accuracy on clean images, in percent. */
    clean: number
    /** Accuracy under the attack, in percent. */
    attacked: number
    /** The attack, as a caption, e.g. "PGD attack, ε = 0.1/255". */
    attack: string
  }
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
      'An adversarial-robustness evaluation of CNN models for COVID-19 chest X-ray classification: a PGD attack at ε = 0.1/255 dropped accuracy from 95.42% to 25.32%, and Grad-CAM showed the model’s attention moving from the lungs to background noise — with what that means for trustworthy medical AI.',
    result: {
      clean: 95.42,
      attacked: 25.32,
      attack: 'PGD attack, ε = 0.1/255',
    },
  },
]

export type SkillGroup = {
  group: string
  items: readonly string[]
  /** Tools and frameworks (as opposed to competencies), which also scroll in the stack band. */
  tools?: boolean
}

export const SKILLS: readonly SkillGroup[] = [
  {
    group: 'Technical competencies',
    items: [
      'Full-stack development',
      'Native iOS development',
      'REST API integration',
      'Database design and modelling',
      'Application testing',
      'CI/CD fundamentals',
      'Containerization',
      'Linux server administration',
      'Application deployment and release',
    ],
  },
  {
    group: 'Languages',
    tools: true,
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
    tools: true,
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
    tools: true,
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
    tools: true,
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
    group: 'Deployment and tooling',
    tools: true,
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
    group: 'Operating systems',
    items: ['Linux (Arch-based, Fedora, Debian-based)', 'macOS', 'Windows'],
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

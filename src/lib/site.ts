/**
 * Every name, role, link and address the site shows, in one place.
 *
 * The site is a pure static bundle: no API calls, no secrets, nothing fetched at runtime. Only
 * `SITE_URL` is configurable per build (`PUBLIC_SITE_URL`); everything else is committed content,
 * sourced from the owner's CV.
 */

export const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'

export const OWNER_NAME = 'Muhammad Hisyam Kamil'
export const ROLE = 'Software Engineer'
/** One-line positioning, used in the hero and the footer. */
export const TAGLINE =
  'Software engineer across web, mobile, iOS and AI — mostly in TypeScript, Go and Swift.'
/** Short location line, shown in the hero meta and the footer. */
export const LOCATION = 'Central Jakarta, Indonesia'

export const CONTACT_EMAIL = 'hisyam@kamil.my.id'
export const PHONE = '+62 896-8085-5665'
/** `tel:` needs the international number with no spaces or dashes. */
export const PHONE_HREF = '+6289680855665'

export const GITHUB_URL = 'https://github.com/hisyam99'
export const LINKEDIN_URL = 'https://linkedin.com/in/hisyam99'
export const INSTAGRAM_URL = 'https://instagram.com/hisyam_net'
export const WAKATIME_URL = 'https://wakatime.com/@hisyam99'
/** The published CV, served as a static file from `public/`; the footer and the contact card link to it. */
export const RESUME_URL = '/muhammad-hisyam-kamil-cv.pdf'
/** The card people save to their phone when they scan the NFC tag on the contact page. */
export const VCARD_URL = '/hisyam-kamil.vcf'

export type Social = {
  label: string
  url: string
  /** Keys into the shared icon map in `SocialIcon.tsx`; keep in step with it. */
  icon: 'github' | 'linkedin' | 'instagram' | 'wakatime' | 'mail' | 'phone'
}

/**
 * The profiles, LinkedIn first — the order matters twice over: it is how the Hero, the Footer and the contact card
 * list them, and LinkedIn is the one a recruiter reaches for first.
 */
export const SOCIALS: readonly Social[] = [
  { label: 'LinkedIn', url: LINKEDIN_URL, icon: 'linkedin' },
  { label: 'GitHub', url: GITHUB_URL, icon: 'github' },
  { label: 'Instagram', url: INSTAGRAM_URL, icon: 'instagram' },
  { label: 'WakaTime', url: WAKATIME_URL, icon: 'wakatime' },
]

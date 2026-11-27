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
  'I design and build software end to end — web, mobile, iOS and AI — and I care how it holds up under real traffic.'
/** Short location line, shown in the hero meta and the footer. */
export const LOCATION = 'Central Jakarta, Indonesia'

export const CONTACT_EMAIL = 'hisyam@kamil.my.id'
export const PHONE = '+62 896-8085-5665'
/** `tel:` needs the international number with no spaces or dashes. */
export const PHONE_HREF = '+6289680855665'

export const GITHUB_URL = 'https://github.com/hisyam99'
export const LINKEDIN_URL = 'https://linkedin.com/in/hisyam99'
export const WAKATIME_URL = 'https://wakatime.com/@hisyam99'
/** Empty until a résumé file is published; the footer omits the link while it is empty. */
export const RESUME_URL = ''

export type Social = {
  label: string
  url: string
  /** Keys into the icon map in the components; keep in step with `SOCIAL_ICONS`. */
  icon: 'github' | 'linkedin' | 'wakatime' | 'mail'
}

export const SOCIALS: readonly Social[] = [
  { label: 'GitHub', url: GITHUB_URL, icon: 'github' },
  { label: 'LinkedIn', url: LINKEDIN_URL, icon: 'linkedin' },
  { label: 'WakaTime', url: WAKATIME_URL, icon: 'wakatime' },
]

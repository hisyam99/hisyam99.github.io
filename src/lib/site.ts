/**
 * Site-wide identity — the single source of truth for the owner's name, role, links and contact details.
 *
 * `SITE_URL` is inlined at build time (`PUBLIC_SITE_URL`, see `.env.example` and `src/global.d.ts`) and falls back to
 * the production origin when the variable is unset, so a dev/test run still reads a real origin.
 *
 * `TAGLINE` is a first-pass draft for owner review; everything else is fixed public identity.
 */

export const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'

export const OWNER_NAME = 'Muhammad Hisyam Kamil'
export const ROLE = 'Software Engineer'
export const TAGLINE =
  'I build fast, accessible web products end to end — from the interface down to the infrastructure behind it.'

export const CONTACT_EMAIL = 'contact@hisyam.net'

export const GITHUB_URL = 'https://github.com/hisyam99'
export const LINKEDIN_URL = 'https://linkedin.com/in/hisyam99'

/** Empty until the owner has a hosted résumé; consumers must tolerate the empty string rather than link nowhere. */
export const RESUME_URL = ''

export type Social = {
  label: string
  url: string
  icon: 'github' | 'linkedin'
}

/**
 * The public profiles shown in the footer and on the contact page. Only links we actually have today: no handle is
 * invented to pad the list. `label` is the English source rendered as data (a proper noun), so it is not translated.
 */
export const SOCIALS: readonly Social[] = [
  { label: 'GitHub', url: GITHUB_URL, icon: 'github' },
  { label: 'LinkedIn', url: LINKEDIN_URL, icon: 'linkedin' },
]

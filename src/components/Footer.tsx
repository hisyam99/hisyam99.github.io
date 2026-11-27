import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { Link } from '@tanstack/react-router'
import { Trans, useLingui } from '@lingui/react/macro'
import { FileText, Mail } from 'lucide-react'

import {
  CONTACT_EMAIL,
  OWNER_NAME,
  RESUME_URL,
  SOCIALS,
  type Social,
} from '@/lib/site'

/**
 * Accessible name per social is the visible, translated label below; the icon is decorative. The brand marks are
 * inline so the site does not pull in a second icon set for four glyphs. `twitter` is kept for Task 5/6 even though
 * no handle ships today.
 */
const SOCIAL_ICONS: Record<
  Social['icon'],
  ComponentType<{ className?: string }>
> = {
  github: ({ className }) => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: ({ className }) => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  twitter: ({ className }) => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z" />
    </svg>
  ),
  mail: Mail,
}

const SOCIAL_LABELS: Record<Social['icon'], React.ReactNode> = {
  github: <Trans>GitHub</Trans>,
  linkedin: <Trans>LinkedIn</Trans>,
  twitter: <Trans>Twitter</Trans>,
  mail: <Trans>Email</Trans>,
}

const NAV_LINKS = [
  { to: '/' as const, label: <Trans>Home</Trans> },
  { to: '/projects' as const, label: <Trans>Projects</Trans> },
  { to: '/about' as const, label: <Trans>About</Trans> },
  { to: '/contact' as const, label: <Trans>Contact</Trans> },
]

const linkClass = 'text-muted-foreground hover:text-foreground'

/**
 * The current year in local time. Reads on the client only, so the server and the first client render agree and the
 * prerendered HTML stays free of a hydration mismatch.
 */
function CurrentYear() {
  const [year, setYear] = useState<number | null>(null)
  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])
  if (year === null) return <>&nbsp;</>
  return <>{year}</>
}

export function Footer() {
  const { t } = useLingui()

  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-2">
          <p className="font-display text-lg text-foreground">{OWNER_NAME}</p>
        </div>

        <nav className="flex flex-col gap-2 text-sm" aria-label={t`Footer`}>
          <p className="font-display text-foreground">
            <Trans>Explore</Trans>
          </p>
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-2 text-sm">
          <p className="font-display text-foreground">
            <Trans>Get in touch</Trans>
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={`inline-flex items-center gap-2 ${linkClass}`}
          >
            <Mail className="size-3.5" aria-hidden="true" />
            {CONTACT_EMAIL}
          </a>
          {SOCIALS.map((social) => {
            const Icon = SOCIAL_ICONS[social.icon]
            return (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <Icon className="size-3.5" />
                {SOCIAL_LABELS[social.icon]}
              </a>
            )
          })}
          {RESUME_URL ? (
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer noopener"
              className={`inline-flex items-center gap-2 ${linkClass}`}
            >
              <FileText className="size-3.5" aria-hidden="true" />
              <Trans>Résumé</Trans>
            </a>
          ) : null}
        </div>
      </div>

      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pb-8 text-xs text-muted-foreground">
        <p>
          &copy; <CurrentYear /> {OWNER_NAME}
        </p>
        {/* Privacy and Credits are prerendered and in the sitemap but reachable from no other nav; surface them here. */}
        <nav className="flex gap-4" aria-label={t`Legal`}>
          <Link to="/privacy" className={linkClass}>
            <Trans>Privacy</Trans>
          </Link>
          <Link to="/credits" className={linkClass}>
            <Trans>Credits</Trans>
          </Link>
        </nav>
      </div>
    </footer>
  )
}

import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { Link } from '@tanstack/react-router'
import { Trans, useLingui } from '@lingui/react/macro'
import { Activity, FileText, Mail, ArrowUpRight } from 'lucide-react'

import { Logo } from '@/components/Logo'
import { PRIMARY_NAV } from '@/lib/nav'
import {
  CONTACT_EMAIL,
  LOCATION,
  OWNER_NAME,
  RESUME_URL,
  SOCIALS,
  TAGLINE,
  type Social,
} from '@/lib/site'

/**
 * Accessible name per social is the visible label from `SOCIALS` (a proper noun rendered as data, like the Hero). The
 * brand marks are inline so the site does not pull in a second icon set for two glyphs.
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
  // Lucide ships no WakaTime mark, so the time-tracker's pulse reads as the nearest honest glyph. The label
  // beside it is "WakaTime", so the icon is decorative and stays out of the accessibility tree.
  wakatime: ({ className }) => (
    <Activity className={className} aria-hidden="true" />
  ),
  mail: ({ className }) => <Mail className={className} aria-hidden="true" />,
}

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
    <footer className="border-t border-frame">
      <div className="mx-auto max-w-6xl px-5 pt-16 md:pt-24">
        {/*
          The email is deliberately secondary here: the home page's inverted CTA band owns the big-email moment, so the
          footer sets a labelled link at heading scale — present and strong, but not a repeat of the display-scale
          address above.
        */}
        <div className="flex flex-col gap-2">
          <p className="text-small text-muted-foreground">
            <Trans>Email</Trans>
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group inline-flex w-fit items-center gap-2 font-display text-h3 tracking-[-0.02em] break-words text-foreground decoration-1 underline-offset-[6px] hover:underline"
          >
            {CONTACT_EMAIL}
            <ArrowUpRight
              className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <div className="mt-14 grid gap-10 pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-3">
            <Logo to="/" />
            <p className="max-w-[34ch] text-small leading-relaxed text-muted-foreground">
              {TAGLINE}
            </p>
            <p className="text-small text-muted-foreground">{LOCATION}</p>
          </div>

          <nav
            className="flex flex-col gap-3 text-small"
            aria-label={t`Footer`}
          >
            <p className="text-small text-muted-foreground">
              <Trans>Explore</Trans>
            </p>
            {PRIMARY_NAV.map((link) => (
              <Link key={link.to} to={link.to} className={linkClass}>
                <span className="link-underline">{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 text-small">
            <p className="text-small text-muted-foreground">
              <Trans>Elsewhere</Trans>
            </p>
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
                  {social.label}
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
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border px-5 py-6 text-small text-muted-foreground">
        <p>
          &copy; <CurrentYear /> {OWNER_NAME}
        </p>
        {/* Privacy and Credits are prerendered and in the sitemap but reachable from no other nav; surface them here. */}
        <nav className="flex gap-4" aria-label={t`Legal`}>
          <Link to="/privacy" className={linkClass}>
            <span className="link-underline">
              <Trans>Privacy</Trans>
            </span>
          </Link>
          <Link to="/credits" className={linkClass}>
            <span className="link-underline">
              <Trans>Credits</Trans>
            </span>
          </Link>
        </nav>
      </div>
    </footer>
  )
}

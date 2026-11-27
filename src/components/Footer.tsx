import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Trans, useLingui } from '@lingui/react/macro'
import { FileText, ArrowUpRight } from 'lucide-react'

import { Logo } from '@/components/Logo'
import { SOCIAL_ICONS } from '@/components/portfolio/SocialIcon'
import { PRIMARY_NAV } from '@/lib/nav'
import {
  CONTACT_EMAIL,
  LOCATION,
  OWNER_NAME,
  RESUME_URL,
  SOCIALS,
  TAGLINE,
} from '@/lib/site'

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

import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans, useLingui } from '@lingui/react/macro'
import type { CSSProperties } from 'react'
import { ArrowUpRight, ChevronRight, Download } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import {
  SOCIAL_ICONS,
  type SocialIconName,
} from '@/components/portfolio/SocialIcon'
import { pageHead } from '@/lib/seo'
import {
  CONTACT_EMAIL,
  LOCATION,
  OWNER_NAME,
  PHONE,
  PHONE_HREF,
  ROLE,
  SOCIALS,
  VCARD_URL,
} from '@/lib/site'

export const Route = createFileRoute('/_public/contact')({
  head: ({ match }) =>
    pageHead({
      path: '/contact',
      title: match.context.i18n._(msg`Contact — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`The digital business card for Muhammad Hisyam Kamil — save the contact, email or call him, or open his LinkedIn, GitHub and Instagram from one page.`,
      ),
    }),
  component: ContactPage,
})

/** The three letters the card shows instead of a photograph: the owner's initials, never a headshot. */
const MONOGRAM = OWNER_NAME.split(/\s+/)
  .map((part) => part[0])
  .join('')
  .slice(0, 3)

type ContactLink = {
  key: string
  href: string
  /** The accessible, visible label. Social names are proper nouns (data); Email and Phone are translated chrome. */
  label: string
  /** A muted second line for the contact rows that carry a literal address or number. */
  value?: string
  icon: SocialIconName
  /** Opens a new tab and gets the outbound arrow; mail and tel stay on the card and get a plain chevron. */
  external: boolean
}

/** One staggered arrival, in the home hero's vocabulary: a small delay per element, content visible without motion. */
function delay(seconds: number) {
  return { '--hero-delay': `${seconds}s` } as CSSProperties
}

/**
 * The contact page as a single premium digital card — the page a stranger opens after tapping the owner's NFC tag,
 * almost always on a phone. One centred glass plate on the plotter sheet holds the monogram, the name and role, the
 * `Save to contacts` vCard download (the point of the card), and a full-width list of tap rows: each profile in
 * `SOCIALS` order, then Email and Phone. The whole card reveals in a short blur-to-sharp stagger.
 *
 * Identity strings and the social labels come from `site.ts` and render as data; only the chrome is translated.
 */
export function ContactPage() {
  const { t } = useLingui()

  const links: ContactLink[] = [
    ...SOCIALS.map((social) => ({
      key: social.url,
      href: social.url,
      label: social.label,
      icon: social.icon,
      external: true,
    })),
    {
      key: 'email',
      href: `mailto:${CONTACT_EMAIL}`,
      label: t`Email`,
      value: CONTACT_EMAIL,
      icon: 'mail',
      external: false,
    },
    {
      key: 'phone',
      href: `tel:${PHONE_HREF}`,
      label: t`Phone`,
      value: PHONE,
      icon: 'phone',
      external: false,
    },
  ]

  return (
    <section className="relative overflow-hidden">
      <PlotterGrid />

      <div className="relative mx-auto flex min-h-[72svh] max-w-6xl items-center justify-center px-5 py-12 md:py-24">
        <div className="mx-auto w-full max-w-md">
          <article className="contact-card overflow-hidden rounded-2xl">
            <div className="relative flex flex-col gap-6 p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="contact-glow pointer-events-none absolute inset-x-0 top-0 h-44"
              />

              <header
                className="hero-fade relative flex flex-col gap-5"
                style={delay(0.05)}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-frame font-display text-small tracking-[0.08em] text-foreground">
                    {MONOGRAM}
                  </span>
                  <span className="font-mono text-mono text-muted-foreground">
                    <Trans>digital card</Trans>
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  <h1 className="font-display text-h3 leading-[1.05] tracking-[-0.03em] text-foreground">
                    {OWNER_NAME}
                  </h1>
                  <p className="text-body text-foreground">{ROLE}</p>
                  <p className="font-mono text-mono text-muted-foreground">
                    {LOCATION}
                  </p>
                </div>
              </header>

              {/* The one action the card exists for: add the owner to the phone's contacts in a single tap. */}
              <a
                href={VCARD_URL}
                download="hisyam-kamil.vcf"
                className="hero-fade relative inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-lg bg-primary text-base font-medium text-primary-foreground transition-colors outline-none select-none hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50"
                style={delay(0.14)}
              >
                <Download className="size-4" aria-hidden="true" />
                <Trans>Save to contacts</Trans>
              </a>
            </div>

            <ul className="flex flex-col">
              {links.map((link, index) => {
                const Icon = SOCIAL_ICONS[link.icon]
                return (
                  <li
                    key={link.key}
                    className="hero-fade"
                    style={delay(0.2 + index * 0.05)}
                  >
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: '_blank', rel: 'noreferrer noopener' }
                        : {})}
                      className="contact-row flex min-h-14 items-center gap-3.5 border-t border-border px-5 py-2.5"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-foreground">
                        <Icon className="size-4" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate text-body text-foreground">
                          {link.label}
                        </span>
                        {link.value ? (
                          <span className="truncate font-mono text-[0.7rem] text-muted-foreground">
                            {link.value}
                          </span>
                        ) : null}
                      </span>
                      {link.external ? (
                        <ArrowUpRight
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      ) : (
                        <ChevronRight
                          className="size-4 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

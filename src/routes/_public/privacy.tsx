import { createFileRoute } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site'

export const Route = createFileRoute('/_public/privacy')({
  // Placeholder per-page head. Deliberately plain (not pageHead): Task 7 introduces pageHead() and rewrites every
  // route's head; the canonical self-references this path so it is never missing in the meantime.
  head: () => ({
    meta: [
      { title: 'Privacy — Muhammad Hisyam Kamil' },
      {
        name: 'description',
        content:
          'How this static portfolio handles your data: no accounts, no analytics, no tracking, and only the preferences your browser remembers.',
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/privacy` }],
  }),
  component: PrivacyPage,
})

/** The privacy note: a static site with no accounts, no analytics and no tracking, in plain language. */
export function PrivacyPage() {
  return (
    <>
      <section className="border-b border-frame">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-24">
          <SectionHeading
            as="h1"
            eyebrow={<Trans>Legal</Trans>}
            title={<Trans>Privacy</Trans>}
            description={
              <Trans>
                What this site does and does not collect, in plain language.
              </Trans>
            }
          />
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-3xl flex-col px-5 py-16 md:py-24">
          <div className="flex flex-col gap-3 pb-10">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>The short version</Trans>
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              <Trans>
                This is a static site. There are no accounts, no contact forms,
                no analytics and no advertising, and nothing you do here is sent
                to a server this site operates.
              </Trans>
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border py-10">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>What is collected</Trans>
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              <Trans>
                The site itself collects nothing. Like any website, the hosts
                that serve it may keep standard request logs — such as your IP
                address and browser user agent — for security and operations.
                Those logs are written by the hosting provider, not by this
                site, and are not used to identify or profile you.
              </Trans>
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border py-10">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>What your browser remembers</Trans>
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              <Trans>
                Your choices are remembered on your own device: the light/dark
                theme and the high-contrast setting in the browser's local
                storage, and the language you pick in a small cookie. They exist
                only so the site looks the way you left it, are read back only
                by this site, and are never used to identify you. Clearing your
                browser data removes them.
              </Trans>
            </p>
          </div>

          <div className="flex flex-col gap-3 border-t border-border py-10">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>Email and external links</Trans>
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              <Trans>
                If you email me, your message and address are handled by an
                email provider so that I can reply. Links to GitHub, LinkedIn
                and other sites take you to services with their own privacy
                policies, which I do not control.
              </Trans>
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="w-fit text-foreground underline underline-offset-4 hover:text-muted-foreground"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <p className="border-t border-border pt-10 text-sm text-muted-foreground">
            <Trans>Last updated November 2026.</Trans>
          </p>
        </div>
      </section>
    </>
  )
}

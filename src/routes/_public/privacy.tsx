import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'

import { GridDissolve, PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { Reveal } from '@/components/portfolio/Reveal'
import { StatementHeading } from '@/components/portfolio/StatementHeading'
import { pageHead } from '@/lib/seo'
import { CONTACT_EMAIL } from '@/lib/site'

export const Route = createFileRoute('/_public/privacy')({
  head: ({ match }) =>
    pageHead({
      path: '/privacy',
      title: match.context.i18n._(msg`Privacy — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`How this static portfolio handles your data: no accounts, no analytics and no tracking, and only the preferences your own browser remembers.`,
      ),
      trail: [match.context.i18n._(msg`Legal`)],
    }),
  component: PrivacyPage,
})

/** The privacy note: a static site with no accounts, no analytics and no tracking, opened on the shared statement. */
export function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <PlotterGrid />
        <GridDissolve />
        <div className="relative mx-auto flex max-w-3xl flex-col gap-6 px-5 pt-16 pb-24 md:pt-24 md:pb-32">
          <StatementHeading
            className="max-w-[22ch]"
            lead={<Trans>Privacy</Trans>}
            aside={<Trans>in plain language</Trans>}
            meta={<Trans>no accounts · no tracking</Trans>}
          />
          <p className="max-w-[54ch] text-lead leading-relaxed text-muted-foreground">
            <Trans>
              What this site does and does not collect, without the legalese.
            </Trans>
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-3xl flex-col px-5 py-16 md:py-24">
          <Reveal className="flex flex-col gap-3 pb-10">
            <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
              <Trans>The short version</Trans>
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground">
              <Trans>
                This is a static site. There are no accounts, no contact forms,
                no analytics and no advertising, and nothing you do here is sent
                to a server this site operates.
              </Trans>
            </p>
          </Reveal>

          <Reveal className="flex flex-col gap-3 border-t border-border py-10">
            <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
              <Trans>What is collected</Trans>
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground">
              <Trans>
                The site itself collects nothing. Like any website, the hosts
                that serve it may keep standard request logs — such as your IP
                address and browser user agent — for security and operations.
                Those logs are written by the hosting provider, not by this
                site, and are not used to identify or profile you.
              </Trans>
            </p>
          </Reveal>

          <Reveal className="flex flex-col gap-3 border-t border-border py-10">
            <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
              <Trans>What your browser remembers</Trans>
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground">
              <Trans>
                Your choices are remembered on your own device: the light/dark
                theme in the browser's local storage, and the language you pick
                in a small cookie. They exist only so the site looks the way you
                left it, are read back only by this site, and are never used to
                identify you. Clearing your browser data removes them.
              </Trans>
            </p>
          </Reveal>

          <Reveal className="flex flex-col gap-3 border-t border-border py-10">
            <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
              <Trans>Email and external links</Trans>
            </h2>
            <p className="text-body leading-relaxed text-muted-foreground">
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
          </Reveal>

          <p className="border-t border-border pt-10 text-sm text-muted-foreground">
            <Trans>Last updated November 2026.</Trans>
          </p>
        </div>
      </section>
    </>
  )
}

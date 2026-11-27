import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { pageHead } from '@/lib/seo'
import { CONTACT_EMAIL, LOCATION, PHONE, PHONE_HREF, SOCIALS } from '@/lib/site'

export const Route = createFileRoute('/_public/contact')({
  head: ({ match }) =>
    pageHead({
      path: '/contact',
      title: match.context.i18n._(msg`Contact — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`Contact Muhammad Hisyam Kamil by email or phone, or find him on GitHub, LinkedIn and WakaTime. Open to full-stack product work, collaborations and interesting problems.`,
      ),
    }),
  component: ContactPage,
})

const linkClass =
  'group inline-flex w-fit items-center gap-2 font-display text-h3 text-foreground underline decoration-1 underline-offset-[6px] hover:decoration-2'

/**
 * The real ways to reach the owner: the contact address as a mailto, the phone number as a tel link, the location
 * as plain text, and each public profile in `SOCIALS`. The identity strings and the social labels are proper nouns
 * from the model (rendered as data), matching how the Hero already shows them; only the headings are chrome.
 */
export function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-frame">
        <PlotterGrid />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionOpener
            as="h1"
            title={<Trans>Get in touch</Trans>}
            description={
              <Trans>
                Open to full-stack product work, collaborations and interesting
                problems. Email is the fastest way to reach me.
              </Trans>
            }
          />
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col gap-9">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
                <Trans>Email</Trans>
              </h2>
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                {CONTACT_EMAIL}
                <ArrowUpRight
                  className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
                <Trans>Phone</Trans>
              </h2>
              <a href={`tel:${PHONE_HREF}`} className={linkClass}>
                {PHONE}
              </a>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
                <Trans>Based in</Trans>
              </h2>
              <p className="font-display text-h3 text-foreground">{LOCATION}</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-h2 leading-[0.98] tracking-[-0.035em] text-foreground">
              <Trans>Elsewhere</Trans>
            </h2>
            <ul className="flex flex-col">
              {SOCIALS.map((social) => (
                <li key={social.url} className="border-t border-frame">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 py-4 text-foreground hover:text-muted-foreground"
                  >
                    <span className="font-display text-h3">{social.label}</span>
                    <ArrowUpRight
                      className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

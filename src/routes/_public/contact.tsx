import { createFileRoute } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { CONTACT_EMAIL, SITE_URL, SOCIALS } from '@/lib/site'

export const Route = createFileRoute('/_public/contact')({
  // Placeholder per-page head. Deliberately plain (not pageHead): Task 7 introduces pageHead() and rewrites every
  // route's head; the canonical self-references this path so it is never missing in the meantime.
  head: () => ({
    meta: [
      { title: 'Contact — Muhammad Hisyam Kamil' },
      {
        name: 'description',
        content:
          'Contact Muhammad Hisyam Kamil by email, or find him on GitHub and LinkedIn. Open to full-stack product work and collaborations.',
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/contact` }],
  }),
  component: ContactPage,
})

/**
 * The two real ways to reach the owner: the contact address as a mailto, and each public profile in `SOCIALS`. The
 * social labels are the proper nouns from the model (rendered as data), matching how the Hero already shows them.
 */
export function ContactPage() {
  return (
    <>
      <section className="border-b border-frame">
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
          <SectionHeading
            as="h1"
            eyebrow={<Trans>Contact</Trans>}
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
        <div className="mx-auto grid max-w-5xl gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>Email</Trans>
            </h2>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex w-fit items-center gap-2 border-b border-frame pb-0.5 font-display text-xl text-foreground transition-colors hover:text-muted-foreground md:text-2xl"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="font-display text-2xl text-foreground">
              <Trans>Elsewhere</Trans>
            </h2>
            <ul className="flex flex-col">
              {SOCIALS.map((social) => (
                <li key={social.url} className="border-t border-frame">
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 py-4 text-foreground transition-colors hover:text-muted-foreground"
                  >
                    <span className="font-display text-lg">{social.label}</span>
                    <ArrowUpRight
                      className="size-4 shrink-0"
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

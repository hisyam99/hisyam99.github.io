import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { CONTACT_EMAIL, SOCIALS } from '@/lib/site'

/**
 * The closing call to action: a big statement, the contact address as a large link (the primary path), and the public
 * profiles. No section opener — this is the one place the type is allowed to just speak.
 */
export function ContactCta() {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-20 md:py-28">
        <h2 className="font-display text-h2 leading-[1.0] tracking-[-0.02em] text-foreground">
          <Trans>Let's build something.</Trans>
        </h2>

        <p className="max-w-[46ch] text-lead leading-relaxed text-muted-foreground">
          <Trans>
            Open to full-stack product work, collaborations and interesting
            problems.
          </Trans>
        </p>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="group inline-flex w-fit items-center gap-2 font-display text-h3 text-foreground underline decoration-1 underline-offset-[6px] hover:decoration-2"
        >
          {CONTACT_EMAIL}
          <ArrowUpRight
            className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-mono text-muted-foreground">
          {SOCIALS.map((social) => (
            <li key={social.url}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 hover:text-foreground"
              >
                {social.label}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

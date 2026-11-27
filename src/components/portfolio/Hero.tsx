import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { Button } from '@/components/ui/button'
import { OWNER_NAME, ROLE, SOCIALS, TAGLINE } from '@/lib/site'

/**
 * The identity moment and the page's only `<h1>`: role, name, tagline, the two primary routes and the public
 * profiles. Identity strings come straight from `site.ts`; the icons' accessible names are the visible labels.
 */
export function Hero() {
  return (
    <section className="border-b border-frame">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-20 md:py-28">
        <SectionHeading
          as="h1"
          eyebrow={ROLE}
          title={OWNER_NAME}
          description={TAGLINE}
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button render={<Link to="/projects" />}>
            <Trans>View projects</Trans>
          </Button>
          <Button variant="outline" render={<Link to="/contact" />}>
            <Trans>Get in touch</Trans>
          </Button>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {SOCIALS.map((social) => (
            <li key={social.url}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="transition-colors hover:text-foreground"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

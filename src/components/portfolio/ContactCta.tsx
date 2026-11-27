import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { Mail } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { Button } from '@/components/ui/button'
import { CONTACT_EMAIL } from '@/lib/site'

/**
 * The closing call to action. The primary path is a real mailto to the contact address; the secondary path leads to
 * the full contact page (built in Task 6) for the social profiles.
 */
export function ContactCta() {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-16 md:py-24">
        <SectionHeading
          eyebrow={<Trans>Contact</Trans>}
          title={<Trans>Let's build something</Trans>}
          description={
            <Trans>
              Open to full-stack product work, collaborations and interesting
              problems. The fastest way to reach me is email.
            </Trans>
          }
        />

        <div className="flex flex-wrap items-center gap-3">
          <Button render={<a href={`mailto:${CONTACT_EMAIL}`} />}>
            <Mail className="size-4" aria-hidden="true" />
            {CONTACT_EMAIL}
          </Button>
          <Button variant="outline" render={<Link to="/contact" />}>
            <Trans>More ways to reach me</Trans>
          </Button>
        </div>
      </div>
    </section>
  )
}

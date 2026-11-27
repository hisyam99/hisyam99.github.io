import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { CONTACT_EMAIL, SOCIALS } from '@/lib/site'

/**
 * The closing call to action, run as a full-bleed inverted band: ink plate, paper text, the plotter sheet drawn in
 * paper. The address is the focal element — set at display scale so the last thing on the page is the one action the
 * visitor should take. Its size is the `--text-h2` recipe with a lower floor (1.45rem), because a 2rem floor makes the
 * one-line address — plus its arrow — wider than a 320px viewport and the band clips it. No section opener — this is
 * the one place the type is allowed to just speak.
 */
export function ContactCta() {
  return (
    <section className="invert-focus relative overflow-hidden bg-foreground text-background">
      <PlotterGrid invert />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-8 px-5 py-20 md:py-28">
        <h2 className="font-display text-display leading-[0.94] tracking-[-0.04em] text-background">
          <Trans>Let's build something.</Trans>
        </h2>

        <p className="max-w-[46ch] text-lead leading-relaxed text-background/80">
          <Trans>
            Open to full-stack product work, collaborations and interesting
            problems.
          </Trans>
        </p>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="group inline-flex w-fit max-w-full items-center gap-3 font-display text-[clamp(1.45rem,2.6vw_+_1rem,3.4rem)] tracking-[-0.03em] break-words text-background underline decoration-1 underline-offset-[10px] hover:decoration-2"
        >
          {CONTACT_EMAIL}
          <ArrowUpRight
            className="size-6 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-small text-background/80">
          {SOCIALS.map((social) => (
            <li key={social.url}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 hover:text-background"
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

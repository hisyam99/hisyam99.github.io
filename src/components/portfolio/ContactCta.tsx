import { Trans } from '@lingui/react/macro'
import { ArrowUpRight, Download } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { CONTACT_EMAIL, RESUME_URL, SOCIALS } from '@/lib/site'

/**
 * The site's mark — a ring with a node riding it and a point at its centre, as in the favicon — drawn large in paper
 * hairlines and cropped by the band's right edge. A still drawing, hidden from assistive tech.
 */
function BandMark() {
  // The node rides the outer ring at about seven o'clock (120°, clockwise from three), where the band's right edge
  // never crops it; the ring breaks around it, exactly like the favicon.
  const gap = 18
  const ring = 236
  const nodeAngle = 120
  const start = ((nodeAngle + gap) * Math.PI) / 180
  const end = ((nodeAngle - gap) * Math.PI) / 180
  const node = (nodeAngle * Math.PI) / 180
  const at = (radius: number, angle: number) =>
    `${(300 + radius * Math.cos(angle)).toFixed(2)} ${(300 + radius * Math.sin(angle)).toFixed(2)}`

  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      focusable="false"
      className="band-mark"
    >
      <circle cx={300} cy={300} r={96} className="band-mark__line" />
      <circle
        cx={300}
        cy={300}
        r={166}
        className="band-mark__line band-mark__line--faint"
      />
      <path
        className="band-mark__line band-mark__line--strong"
        d={`M${at(ring, start)} A${ring} ${ring} 0 1 1 ${at(ring, end)}`}
      />
      <circle cx={300} cy={300} r={22} className="band-mark__dot" />
      <circle
        cx={300 + ring * Math.cos(node)}
        cy={300 + ring * Math.sin(node)}
        r={22}
        className="band-mark__dot"
      />
    </svg>
  )
}

/**
 * The closing call to action, run as a full-bleed inverted band: ink plate, paper text and the plotter sheet drawn in
 * paper — the page ends on the same sheet it opened with. On wide screens the site's ring mark sits large and cropped
 * on the right. The address is the focal element, set at display scale so the last thing on the page is the one
 * action the visitor should take; its size is the `--text-h2` recipe with a lower floor (1.45rem), because a 2rem
 * floor makes the one-line address — plus its arrow — wider than a 320px viewport. No section opener — this is the one
 * place the type is allowed to just speak.
 */
export function ContactCta() {
  return (
    <section className="invert-focus relative overflow-hidden bg-foreground text-background">
      <PlotterGrid invert />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 hidden w-[34rem] translate-x-[22%] -translate-y-1/2 md:block lg:w-[40rem]"
      >
        <BandMark />
      </div>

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

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            href={RESUME_URL}
            download
            className="inline-flex h-10 items-center gap-2 rounded-full border border-background/40 px-5 text-small text-background transition-colors hover:bg-background hover:text-foreground"
          >
            <Download className="size-4" aria-hidden="true" />
            <Trans>Download CV</Trans>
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
      </div>
    </section>
  )
}

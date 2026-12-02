import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { Trans, useLingui } from '@lingui/react/macro'
import { ArrowUpRight, Download } from 'lucide-react'

import {
  GridDissolve,
  PlotterGrid,
  PlotterTicks,
} from '@/components/portfolio/PlotterGrid'
import { Button } from '@/components/ui/button'
import { NOW } from '@/lib/profile'
import {
  CONTACT_EMAIL,
  LOCATION,
  OWNER_NAME,
  RESUME_URL,
  SOCIALS,
} from '@/lib/site'

/**
 * The identity moment and the page's only `<h1>`, kept deliberately text-first: the name, one line of what I
 * do, and a plain definition list of the facts a visitor came for (what I am doing now, location, email,
 * elsewhere). No hero portrait — the proof lives in the work screenshots further down, not in a headshot here.
 *
 * The plotter sheet is the backdrop, with real coordinate ticks on the top and right edges and a vertical
 * signature up the left; it is the only home section that keeps the sheet, and its lower edge dissolves into the
 * page through a progressive blur rather than ending on a rule. A soft pointer spotlight brightens the sheet under
 * the cursor. The headline mask-reveals on arrival; the lede, meta list and CTAs follow in a short stagger.
 *
 * Identity strings (`OWNER_NAME`, `LOCATION`, the email and the socials) come from `site.ts` and `NOW` from
 * `profile.ts`; they render as data, and only the labels and CTAs are UI chrome.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLingui()

  function trackPointer(event: PointerEvent<HTMLElement>) {
    const section = sectionRef.current
    if (!section) return
    const rect = section.getBoundingClientRect()
    section.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    section.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    section.dataset.spotlight = 'on'
  }

  function clearSpotlight() {
    sectionRef.current?.removeAttribute('data-spotlight')
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={trackPointer}
      onPointerLeave={clearSpotlight}
      className="relative overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <PlotterGrid />
        <div className="hero-spot absolute inset-0" />
      </div>
      <PlotterTicks />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-10 items-center justify-center md:flex"
      >
        <span className="rotate-180 font-mono text-[0.6875rem] tracking-[0.08em] whitespace-nowrap text-muted-foreground [writing-mode:vertical-rl]">
          hisyam.net — portfolio / 2026
        </span>
      </div>
      <GridDissolve />

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-24 md:pt-28 md:pb-36">
        <h1 className="reveal-line font-display text-h3 leading-[1.12] tracking-[-0.02em] text-foreground">
          <span style={{ animationDelay: '0.06s' } as CSSProperties}>
            {OWNER_NAME}
          </span>
        </h1>

        {/*
          The mixed-font statement: the sans leads, the classic serif carries the scope, and the programmer mono lands
          the languages. Each segment arrives its own way (see the `mix-*-in` keyframes in `styles.css`).
        */}
        <p className="mt-6 max-w-[40ch] text-h2 leading-[1.12] tracking-[-0.02em] text-balance text-foreground">
          <span className="mix mix-sans font-semibold">
            {t`Software engineer`}
          </span>{' '}
          <span className="mix mix-serif text-muted-foreground italic">
            {t`across web, mobile and iOS`}
          </span>{' '}
          <span className="mix mix-mono align-[0.06em] text-[0.6em] leading-[1.5] tracking-[0.02em] text-muted-foreground">
            {t`mostly TypeScript, Go and Swift`}
          </span>
        </p>

        <dl
          className="hero-fade mt-12 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-frame pt-8 sm:grid-cols-[9rem_1fr] sm:gap-y-5"
          style={{ '--hero-delay': '0.32s' } as CSSProperties}
        >
          <dt className="font-mono text-small text-muted-foreground">
            <Trans>Now</Trans>
          </dt>
          <dd className="text-body text-foreground">
            {NOW.place}
            <span className="text-muted-foreground"> · {NOW.detail}</span>
          </dd>

          <dt className="font-mono text-small text-muted-foreground">
            <Trans>Based in</Trans>
          </dt>
          <dd className="text-body text-foreground">{LOCATION}</dd>

          <dt className="font-mono text-small text-muted-foreground">
            <Trans>Email</Trans>
          </dt>
          <dd className="text-body">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-foreground underline decoration-frame underline-offset-4 hover:decoration-foreground"
            >
              {CONTACT_EMAIL}
            </a>
          </dd>

          <dt className="font-mono text-small text-muted-foreground">
            <Trans>Elsewhere</Trans>
          </dt>
          <dd>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-body">
              {SOCIALS.map((social) => (
                <li key={social.url}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 text-foreground underline decoration-frame underline-offset-4 hover:decoration-foreground"
                  >
                    {social.label}
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </dl>

        <div
          className="hero-fade mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"
          style={{ '--hero-delay': '0.42s' } as CSSProperties}
        >
          <Button render={<Link to="/projects" />}>
            <Trans>See the work</Trans>
            <ArrowUpRight aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            render={<a href={RESUME_URL} download />}
            className="border-frame bg-transparent"
          >
            <Download aria-hidden="true" />
            <Trans>Download CV</Trans>
          </Button>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 text-body text-foreground underline decoration-frame underline-offset-4 hover:decoration-foreground"
          >
            <Trans>Get in touch</Trans>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

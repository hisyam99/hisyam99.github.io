import { useRef, type CSSProperties, type PointerEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'

import { PlotterGrid, PlotterTicks } from '@/components/portfolio/PlotterGrid'
import { Button } from '@/components/ui/button'
import {
  CONTACT_EMAIL,
  LOCATION,
  OWNER_NAME,
  ROLE,
  SOCIALS,
  TAGLINE,
} from '@/lib/site'

/**
 * The identity moment and the page's only `<h1>`. The composition is deliberately off the grid: on desktop the huge
 * headline spans the sheet, the body copy sits under its left half, and the portrait is anchored to the lower right —
 * pushed past the container edge with a negative margin and dropped below the headline baseline, its registration
 * ticks reaching back into the type column. Under `md` it all stacks, headline then portrait then the copy.
 *
 * The plotter sheet is the backdrop, with real coordinate ticks on the top and right edges and a vertical signature up
 * the left. A soft pointer spotlight darkens the sheet under the cursor — the page's one signature interaction. The
 * headline mask-reveals on arrival; the lede, CTAs, socials and portrait follow in a short stagger.
 *
 * Identity strings (`OWNER_NAME`, `ROLE`, `LOCATION`, `TAGLINE`) come from `site.ts` and are rendered as data, not
 * translated; only the CTAs are UI chrome.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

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
      className="relative overflow-hidden border-b border-frame"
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

      <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="md:grid md:grid-cols-12 md:items-end md:gap-x-8">
          <div className="md:col-span-8 md:col-start-1 md:row-start-1 md:relative md:z-20">
            <p className="reveal-line text-small text-muted-foreground">
              <span style={{ animationDelay: '0.02s' } as CSSProperties}>
                {OWNER_NAME} — {ROLE}
              </span>
            </p>

            <h1 className="reveal-line mt-5 font-display text-display leading-[0.92] tracking-[-0.04em] text-foreground">
              <span style={{ animationDelay: '0.14s' } as CSSProperties}>
                <Trans>Designs that ship.</Trans>
              </span>
            </h1>

            <p
              className="hero-fade mt-5 text-small text-muted-foreground"
              style={{ '--hero-delay': '0.24s' } as CSSProperties}
            >
              {LOCATION}
            </p>
          </div>

          <div className="mt-10 md:col-span-4 md:col-start-9 md:row-start-1 md:row-end-3 md:z-30 md:mt-0 md:-mr-4 md:self-end md:translate-y-8 lg:-mr-6 lg:translate-y-12">
            <figure
              className="hero-fade reg-marks border border-frame bg-card"
              style={{ '--hero-delay': '0.42s' } as CSSProperties}
            >
              <span className="reg-marks-inner">
                <img
                  src="/portrait-1000.jpg"
                  srcSet="/portrait-640.jpg 640w, /portrait-1000.jpg 1000w"
                  sizes="(min-width: 768px) 30vw, 90vw"
                  width={1000}
                  height={1000}
                  alt={`${OWNER_NAME}, ${ROLE}`}
                  fetchPriority="high"
                  className="block h-auto w-full"
                />
              </span>
            </figure>
            <p className="mt-3 font-mono text-[0.625rem] leading-none text-muted-foreground">
              fig. 01 — portrait / 2026
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-7 md:col-span-6 md:col-start-1 md:row-start-2 md:relative md:z-20 md:mt-9">
            <p
              className="hero-fade max-w-[42ch] text-lead leading-relaxed text-muted-foreground"
              style={{ '--hero-delay': '0.3s' } as CSSProperties}
            >
              {TAGLINE}
            </p>

            <div
              className="hero-fade flex flex-wrap items-center gap-x-6 gap-y-3"
              style={{ '--hero-delay': '0.4s' } as CSSProperties}
            >
              <Button render={<Link to="/projects" />}>
                <Trans>See the work</Trans>
                <ArrowUpRight aria-hidden="true" />
              </Button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-body text-foreground underline-offset-4 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            <ul
              className="hero-fade flex flex-wrap gap-x-6 gap-y-2 text-small text-muted-foreground"
              style={{ '--hero-delay': '0.48s' } as CSSProperties}
            >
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
        </div>
      </div>
    </section>
  )
}

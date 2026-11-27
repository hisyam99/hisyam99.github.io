import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'

import { Button } from '@/components/ui/button'
import { CONTACT_EMAIL, OWNER_NAME, ROLE, SOCIALS, TAGLINE } from '@/lib/site'

/**
 * The identity moment and the page's only `<h1>`. Asymmetric on desktop (type left, the portrait right) and stacked
 * under 720px. The plotter grid sits behind the whole section behind a radial mask; the headline is mask-revealed on
 * arrival, with the lede, CTAs, socials and portrait following in a short stagger.
 *
 * Identity strings (`OWNER_NAME`, `ROLE`, `TAGLINE`) come from `site.ts` and are rendered as data, not translated;
 * only the CTAs are UI chrome.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-frame">
      <div
        aria-hidden="true"
        className="plotter-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto grid max-w-5xl gap-12 px-5 py-16 min-[720px]:grid-cols-[1.15fr_0.85fr] min-[720px]:items-center min-[720px]:gap-14 min-[720px]:py-24">
        <div className="flex flex-col gap-7">
          <p className="reveal-line font-mono text-mono text-muted-foreground">
            <span style={{ animationDelay: '0.02s' }}>
              {OWNER_NAME} — {ROLE}
            </span>
          </p>

          <h1 className="font-display text-display leading-[0.98] tracking-[-0.03em] text-foreground">
            <span className="reveal-line">
              <span style={{ animationDelay: '0.12s' }}>
                <Trans>Designs that ship.</Trans>
              </span>
            </span>
          </h1>

          <p
            className="hero-fade max-w-[42ch] text-lead leading-relaxed text-muted-foreground"
            style={{ '--hero-delay': '0.32s' } as CSSProperties}
          >
            {TAGLINE}
          </p>

          <div
            className="hero-fade flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ '--hero-delay': '0.42s' } as CSSProperties}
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
            className="hero-fade flex flex-wrap gap-x-6 gap-y-2 font-mono text-mono text-muted-foreground"
            style={{ '--hero-delay': '0.5s' } as CSSProperties}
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

        <figure
          className="hero-fade reg-marks w-full max-w-sm justify-self-start border border-frame bg-card min-[720px]:justify-self-end"
          style={{ '--hero-delay': '0.44s' } as CSSProperties}
        >
          <span className="reg-marks-inner">
            <img
              src="/portrait-1000.jpg"
              srcSet="/portrait-640.jpg 640w, /portrait-1000.jpg 1000w"
              sizes="(min-width: 720px) 40vw, 90vw"
              width={1000}
              height={1000}
              alt={`${OWNER_NAME}, ${ROLE}`}
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </span>
          <figcaption className="border-t border-frame px-3 py-2 font-mono text-mono text-muted-foreground">
            {OWNER_NAME} — {ROLE}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

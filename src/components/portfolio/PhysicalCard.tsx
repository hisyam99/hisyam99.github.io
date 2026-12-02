import { Nfc } from 'lucide-react'

import { OWNER_NAME, ROLE } from '@/lib/site'

/**
 * The site's mark as drawn in the favicon: a ring broken around a node at one o'clock, and a point at its centre. It
 * takes the current text colour, so it prints in paper on the ink card.
 */
function RingMark({ className }: Readonly<{ className?: string }>) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path
        d="M52.54 24.12 A22 22 0 1 1 39.88 11.46"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={32} cy={32} r={6.5} fill="currentColor" />
      <circle cx={47.56} cy={16.44} r={6.5} fill="currentColor" />
    </svg>
  )
}

/**
 * The physical business card — the NFC card the contact page is usually opened from — as a two-sided object for the
 * page's opening sequence: it drops in back side up, flips to its face, then opens out into the digital card (see
 * `.card-stage` in `styles.css`). The digital card below carries every fact and action, so this one is decoration
 * and is hidden from assistive tech.
 */
export function PhysicalCard() {
  return (
    <div aria-hidden="true" className="pcard-drop">
      <div className="pcard">
        <div className="pcard__face pcard__face--front">
          <div className="flex items-start justify-between">
            <RingMark className="size-9" />
            <Nfc className="size-6 opacity-70" />
          </div>
          <div className="flex items-end justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
              <p className="font-display text-[clamp(1rem,4.6vw,1.3rem)] leading-[1.1] tracking-[-0.02em]">
                {OWNER_NAME}
              </p>
              <p className="font-mono text-[0.625rem] opacity-70">{ROLE}</p>
            </div>
            <p className="shrink-0 font-mono text-[0.625rem] opacity-70">
              hisyam.net
            </p>
          </div>
        </div>

        <div className="pcard__face pcard__face--back">
          <span className="pcard__grid" />
          <RingMark className="relative w-[30%]" />
          <p className="relative font-mono text-[0.625rem] tracking-[0.04em] opacity-70">
            hisyam.net
          </p>
        </div>
      </div>
    </div>
  )
}

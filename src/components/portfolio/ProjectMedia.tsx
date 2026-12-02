import type { ProjectMedia as Media, Shot } from '@/lib/profile'
import { cn } from '@/lib/utils'

/** `srcset`/`sizes` for one capture: the half-width file first, the full one second. */
function sources(shot: Shot, sizes: string) {
  return {
    src: shot.src,
    srcSet: shot.srcSmall
      ? `${shot.srcSmall} ${shot.width / 2}w, ${shot.src} ${shot.width}w`
      : undefined,
    sizes: shot.srcSmall ? sizes : undefined,
    width: shot.width,
    height: shot.height,
    alt: shot.alt,
    loading: 'lazy' as const,
    decoding: 'async' as const,
  }
}

/**
 * A browser capture: the screenshot in a rounded window with a hairline edge and a soft shadow, whose only chrome is a
 * bar of three hollow circles and, when the project has one, its public address.
 */
function BrowserFrame({
  shot,
  address,
}: Readonly<{ shot: Shot; address?: string }>) {
  return (
    <figure className="work-figure browser-frame">
      <span className="browser-bar" aria-hidden="true">
        <span className="browser-bar__dot" />
        <span className="browser-bar__dot" />
        <span className="browser-bar__dot" />
        {address ? (
          <span className="ml-3 truncate font-mono text-[0.6875rem] text-muted-foreground">
            {address}
          </span>
        ) : null}
      </span>
      <span className="work-media">
        <img
          {...sources(shot, '(min-width: 768px) 56vw, 92vw')}
          className="work-media__img"
        />
      </span>
    </figure>
  )
}

/** A landscape phone capture in a proportional bezel, on the plotter sheet. */
function LandscapeFrame({ shot }: Readonly<{ shot: Shot }>) {
  return (
    <figure className="work-figure work-figure--bare">
      <span className="device device--landscape">
        <img
          {...sources(shot, '(min-width: 768px) 56vw, 92vw')}
          className="device__screen"
        />
      </span>
    </figure>
  )
}

/**
 * Up to three portrait phone screens side by side. The middle one stands a little taller and forward, so the row reads
 * as a composed set rather than a strip of thumbnails; two screens simply sit side by side.
 */
function PhoneRow({ shots }: Readonly<{ shots: readonly Shot[] }>) {
  const three = shots.length >= 3

  return (
    <figure className="work-figure work-figure--bare flex items-center justify-center gap-[4%] py-[4%]">
      {shots.slice(0, 3).map((shot, index) => (
        <span
          key={shot.src}
          className={cn(
            'device w-[30%] max-w-56',
            three && index === 1 && 'relative z-[1] w-[33%] -translate-y-[4%]',
            three && index !== 1 && 'translate-y-[3%]',
          )}
        >
          <img
            {...sources(shot, '(min-width: 768px) 18vw, 30vw')}
            className="device__screen"
          />
        </span>
      ))}
    </figure>
  )
}

function Frame({ media }: Readonly<{ media: Media }>) {
  switch (media.kind) {
    case 'browser':
      return <BrowserFrame shot={media.shot} address={media.address} />
    case 'landscape':
      return <LandscapeFrame shot={media.shot} />
    case 'phones':
      return <PhoneRow shots={media.shots} />
  }
}

/**
 * The screenshots for one project, in the frame that matches how they were captured, set on a stage: a rounded panel
 * in the recessed tone with faint rings behind the media, the way a product is shot.
 */
export function ProjectMedia({ media }: Readonly<{ media: Media }>) {
  return (
    <div className="stage">
      <Frame media={media} />
    </div>
  )
}

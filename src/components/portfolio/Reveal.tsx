import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger, in milliseconds, applied when the element eases in. */
  delay?: number
}

/**
 * A scroll arrival that is an enhancement, never a gate: the element is visible by default (no CSS hides it), and
 * only after mount — in a browser that supports `IntersectionObserver` and allows motion — does it hide a
 * below-the-fold element and reveal it on entry. Anything already in view, any reduced-motion user, a no-JS render
 * and the prerendered HTML all show the content immediately.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'out' | 'in' | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === 'undefined') return

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reducedMotion) return

    // Only elements that start below the fold animate; anything on screen at mount stays exactly where it is.
    if (element.getBoundingClientRect().top < window.innerHeight * 0.85) return

    setState('out')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('in')
            observer.disconnect()
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={state ?? undefined}
      className={className}
      style={
        state === 'in' && delay ? { transitionDelay: `${delay}ms` } : undefined
      }
    >
      {children}
    </div>
  )
}

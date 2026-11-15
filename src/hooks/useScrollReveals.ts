import { useEffect, useLayoutEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export type ScrollReveal = {
  trigger: string
  targets: string
  from?: gsap.TweenVars
  to?: gsap.TweenVars
  duration?: number
  stagger?: number
  start?: string
}

export function useScrollReveals(
  scopeRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const scope = scopeRef.current

    if (
      !scope ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return undefined
    }

    const elements = scope.querySelectorAll<HTMLElement>('[data-reveal]')

    if (elements.length === 0) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1,
      },
    )

    scope.classList.add('has-reveal-js')
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      scope.classList.remove('has-reveal-js')
    }
  }, [scopeRef])
}

export function useGsapScrollReveals(
  scopeRef: RefObject<HTMLElement | null>,
  reveals: readonly ScrollReveal[],
  refreshKey?: unknown,
) {
  useEffect(() => {
    const scope = scopeRef.current

    if (!scope) {
      return undefined
    }

    const media = gsap.matchMedia(scope)

    media.add(
      { reduceMotion: '(prefers-reduced-motion: reduce)' },
      ({ conditions }) => {
        if (conditions?.reduceMotion) {
          return
        }

        reveals.forEach(
          ({
            trigger,
            targets,
            from = {},
            to = {},
            duration = 0.7,
            stagger = 0,
            start = 'top 82%',
          }) => {
            gsap.fromTo(
              targets,
              { autoAlpha: 0, y: 18, ...from },
              {
                autoAlpha: 1,
                x: 0,
                y: 0,
                ...to,
                duration,
                stagger,
                ease: 'power2.out',
                immediateRender: false,
                scrollTrigger: {
                  trigger,
                  start,
                  toggleActions: 'play none none reverse',
                },
              },
            )
          },
        )
      },
    )

    return () => media.revert()
  }, [scopeRef, reveals, refreshKey])
}

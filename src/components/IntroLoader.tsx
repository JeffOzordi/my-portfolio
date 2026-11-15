import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

const greetings = [
  { text: 'Hello', lang: 'en' },
  { text: 'Bonjour', lang: 'fr' },
  { text: 'Hola', lang: 'es' },
  { text: '你好', lang: 'zh' },
  { text: 'How far?', lang: 'en-NG' },
  { text: 'Ndewo', lang: 'ig' },
  { text: 'Sannu', lang: 'ha' },
  { text: 'Báwo ni', lang: 'yo' },
]

const initialCurtainPath = 'M0 0 H100 V100 C75 108 25 92 0 100 Z'
const liftedCurtainPath = 'M0 0 H100 V-14 C75 -6 25 -22 0 -14 Z'

type IntroLoaderProps = {
  onExitStart: () => void
  onComplete: () => void
}

export function IntroLoader({ onExitStart, onComplete }: IntroLoaderProps) {
  const loaderRef = useRef<HTMLDivElement | null>(null)
  const [activeGreeting, setActiveGreeting] = useState(0)

  useEffect(() => {
    const loader = loaderRef.current

    if (!loader) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    let hasStartedExit = false
    let hasCompleted = false

    document.body.style.overflow = 'hidden'

    const startExit = () => {
      if (hasStartedExit) {
        return
      }

      hasStartedExit = true
      onExitStart()
    }

    const complete = () => {
      if (hasCompleted) {
        return
      }

      startExit()
      hasCompleted = true
      onComplete()
    }

    const fallbackTimer = window.setTimeout(
      complete,
      reduceMotion ? 1800 : 6000,
    )

    let context: gsap.Context | undefined

    try {
      context = gsap.context(() => {
        const greetingElements =
          gsap.utils.toArray<HTMLElement>('.intro-loader-greeting')
        const greetingGroup = loader.querySelector('.intro-loader-greetings')
        const curtainPath = loader.querySelector('.intro-loader-curtain path')

        if (!greetingGroup || !curtainPath || greetingElements.length === 0) {
          complete()
          return
        }

        gsap.set(greetingElements, { autoAlpha: 0, y: 8 })

        const timeline = gsap.timeline({ onComplete: complete })

        if (reduceMotion) {
          setActiveGreeting(0)
          timeline
            .to(greetingElements[0], {
              autoAlpha: 1,
              y: 0,
              duration: 0.12,
              ease: 'power2.out',
            })
            .to({}, { duration: 0.32 })
            .to(greetingGroup, { autoAlpha: 0, duration: 0.08 })
            .call(startExit)
            .to(curtainPath, {
              attr: { d: liftedCurtainPath },
              duration: 0.28,
              ease: 'power2.inOut',
            })

          return
        }

        greetings.forEach((_, index) => {
          timeline
            .call(() => setActiveGreeting(index))
            .to(greetingElements[index], {
              autoAlpha: 1,
              y: 0,
              duration: 0.18,
              ease: 'power2.out',
            })
            .to(
              greetingElements[index],
              {
                autoAlpha: 0,
                y: -8,
                duration: 0.1,
                ease: 'power1.in',
              },
              '+=0.08',
            )
        })

        timeline
          .to(greetingGroup, { autoAlpha: 0, duration: 0.1 })
          .call(startExit)
          .to(curtainPath, {
            attr: { d: liftedCurtainPath },
            duration: 0.78,
            ease: 'power3.inOut',
          })
      }, loader)
    } catch (error) {
      console.error('Intro loader animation failed; skipping the animation.', error)
      complete()
    }

    return () => {
      window.clearTimeout(fallbackTimer)
      context?.revert()
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete, onExitStart])

  return (
    <div ref={loaderRef} className="intro-loader">
      <svg
        className="intro-loader-curtain"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={initialCurtainPath} />
      </svg>

      <div className="intro-loader-greetings" aria-hidden="true">
        {greetings.map(({ text, lang }) => (
          <div
            className="intro-loader-greeting"
            key={lang}
            lang={lang}
          >
            <span className="intro-loader-dot" />
            <span>{text}</span>
          </div>
        ))}
      </div>

      <span className="visually-hidden" role="status" aria-live="polite">
        <span lang={greetings[activeGreeting].lang}>
          {greetings[activeGreeting].text}
        </span>
      </span>
    </div>
  )
}

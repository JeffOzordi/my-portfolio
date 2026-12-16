import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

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

type IntroLoaderProps = {
  onExitStart: () => void
  onComplete: () => void
}

export function IntroLoader({
  onExitStart,
  onComplete,
}: IntroLoaderProps) {
  const loaderRef = useRef<HTMLDivElement | null>(null)
  const [activeGreeting, setActiveGreeting] = useState(0)
  const [phase, setPhase] = useState<'greeting' | 'cover' | 'exit'>('greeting')
  const reduceMotion = useReducedMotion()
  const exitStartedRef = useRef(false)
  const completeRef = useRef(false)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      const timer = window.setTimeout(() => {
        if (!exitStartedRef.current) {
          exitStartedRef.current = true
          onExitStart()
        }
        setPhase('exit')
      }, 300)
      return () => window.clearTimeout(timer)
    }

    if (phase !== 'greeting') return

    if (activeGreeting >= greetings.length) {
      setPhase('cover')
      if (!exitStartedRef.current) {
        exitStartedRef.current = true
        onExitStart()
      }
      return
    }

    const timer = window.setTimeout(
      () => setActiveGreeting((current) => current + 1),
      280,
    )
    return () => window.clearTimeout(timer)
  }, [activeGreeting, onExitStart, phase, reduceMotion])

  useEffect(() => {
    if (phase !== 'cover') return
    const timer = window.setTimeout(() => setPhase('exit'), reduceMotion ? 120 : 760)
    return () => window.clearTimeout(timer)
  }, [phase, reduceMotion])

  useEffect(() => {
    const fallback = window.setTimeout(() => {
      if (!completeRef.current) {
        completeRef.current = true
        onComplete()
      }
    }, reduceMotion ? 1000 : 7000)
    return () => window.clearTimeout(fallback)
  }, [onComplete, reduceMotion])

  return (
    <div ref={loaderRef} className="intro-loader">
      <motion.div
        className="intro-loader-greetings"
        aria-hidden="true"
        animate={
          phase === 'greeting'
            ? { opacity: 1 }
            : { opacity: 0 }
        }
        transition={{ duration: reduceMotion ? 0.08 : 0.18 }}
      >
        {greetings.map(({ text, lang }, index) => (
          <motion.div
            className="intro-loader-greeting"
            key={lang}
            lang={lang}
            animate={
              index === activeGreeting && phase === 'greeting'
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: index < activeGreeting ? -8 : 8 }
            }
            transition={{
              duration: reduceMotion ? 0.08 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="intro-loader-dot" />
            <span>{text}</span>
          </motion.div>
        ))}
      </motion.div>

      {(phase === 'cover' || phase === 'exit') && (
        <div className="intro-loader-curtain" aria-hidden="true">
          {Array.from({ length: 4 }).map((_, index) => (
            <motion.div
              className="intro-loader-curtain-panel"
              key={index}
              initial={reduceMotion ? false : { y: '105%' }}
              animate={
                phase === 'cover'
                  ? { y: '0%' }
                  : { y: '-105%' }
              }
              transition={{
                duration: reduceMotion ? 0.12 : phase === 'cover' ? 0.76 : 0.9,
                delay: reduceMotion ? 0 : phase === 'cover' ? index * 0.08 : index * 0.09,
                ease: [0.76, 0, 0.24, 1],
              }}
              onAnimationComplete={() => {
                if (phase === 'exit' && index === 3 && !completeRef.current) {
                  completeRef.current = true
                  onComplete()
                }
              }}
            />
          ))}
        </div>
      )}

      <span className="visually-hidden" role="status" aria-live="polite">
        <span lang={greetings[Math.min(activeGreeting, greetings.length - 1)].lang}>
          {greetings[Math.min(activeGreeting, greetings.length - 1)].text}
        </span>
      </span>
    </div>
  )
}

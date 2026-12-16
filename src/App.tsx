import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useReducedMotion } from 'framer-motion'
import { Navigation } from './components/Navigation'
import { LinkArrow } from './components/LinkArrow'
import { ProjectCard } from './components/ProjectCard'
import { ProjectDetailPage } from './components/ProjectDetailPage'
import { IntroLoader } from './components/IntroLoader'
import { CommunityPage } from './components/CommunityPage'
import { CommunityDetailPage } from './components/CommunityDetailPage'
import { ExperiencePage } from './components/ExperiencePage'
import { PageEnd } from './components/PageEnd'
import {
  featuredProjects,
  projectCategories,
  projects,
  type ProjectFilter,
} from './data/portfolio'
import {
  useGsapScrollReveals,
  useScrollReveals,
  type ScrollReveal,
} from './hooks/useScrollReveals'
import portraitImage from './assets/me-cutout.png'

gsap.registerPlugin(ScrollTrigger)

const placeholderReveals: ScrollReveal[] = [
  {
    trigger: '.placeholder-panel',
    targets: '.placeholder-panel > *',
    from: { y: 16 },
    stagger: 0.08,
  },
]

function PlaceholderPage({ title }: { title: string }) {
  const revealScopeRef = useRef<HTMLElement | null>(null)
  useGsapScrollReveals(revealScopeRef, placeholderReveals)

  return (
    <main ref={revealScopeRef} className="page-shell">
      <section className="section-shell">
        <div className="container">
          <div className="placeholder-panel">
            <p className="eyebrow">Portfolio</p>
            <h2>{title}</h2>
            <p>
              Coming soon. This section is prepared for the future pages of the
              portfolio.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

function HomePage({
  introStarted,
  onHeroEntranceComplete,
}: {
  introStarted: boolean
  onHeroEntranceComplete: () => void
}) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const reduceMotion = useReducedMotion()
  const heroCompleteReportedRef = useRef(false)
  useScrollReveals(containerRef)

  useEffect(() => {
    if (reduceMotion && introStarted && !heroCompleteReportedRef.current) {
      heroCompleteReportedRef.current = true
      onHeroEntranceComplete()
    }
  }, [introStarted, onHeroEntranceComplete, reduceMotion])

  useEffect(() => {
    if (!introStarted) {
      return undefined
    }

    const scope = containerRef.current

    if (!scope) {
      return undefined
    }

    const media = gsap.matchMedia(scope)

    media.add(
      {
        reduceMotion: '(prefers-reduced-motion: reduce)',
        compact: '(max-width: 640px)',
      },
      ({ conditions }) => {
        if (conditions?.reduceMotion) {
          return
        }

        const compact = conditions?.compact ?? false

        gsap.to('.hero-marquee-track', {
          xPercent: -50,
          duration: 24,
          repeat: -1,
          ease: 'none',
        })

        gsap.to('.hero-marquee', {
          x: compact ? -12 : -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

        gsap.to('.hero-portrait img', {
          yPercent: compact ? -1 : -2,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        })

      },
    )

    return () => media.revert()
  }, [introStarted])

  return (
    <main ref={containerRef} className="page-shell">
      <section className="hero-shell">
        <div className="hero-stage">
          <motion.div
            className="hero-portrait"
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion || introStarted ? 'visible' : 'hidden'}
            onAnimationComplete={() => {
              if (introStarted && !heroCompleteReportedRef.current) {
                heroCompleteReportedRef.current = true
                onHeroEntranceComplete()
              }
            }}
            variants={{
              hidden: { clipPath: 'inset(100% 0 0 0)', y: 18, opacity: 0 },
              visible: {
                clipPath: 'inset(0% 0 0 0)',
                y: 0,
                opacity: 1,
                transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
              },
            }}
          >
            <img
              src={portraitImage}
              alt="Ozordi Jefferson standing with arms crossed"
            />
          </motion.div>

          <motion.div
            className="hero-topline"
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion || introStarted ? 'visible' : 'hidden'}
            variants={{
              hidden: { y: 12, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <p>Software | Products | Community</p>
          </motion.div>

          <motion.h1
            className="hero-name"
            aria-label="Ozordi Jefferson"
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion || introStarted ? 'visible' : 'hidden'}
            variants={{
              hidden: { clipPath: 'inset(100% 0 0 0)', opacity: 0 },
              visible: {
                clipPath: 'inset(0% 0 0 0)',
                opacity: 1,
                transition: { duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <motion.div
              className="hero-marquee"
              variants={{
                hidden: { x: 32 },
                visible: { x: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <div className="hero-marquee-track" aria-hidden="true">
                <span>Ozordi Jefferson ~</span>
                <span> Ozordi Jefferson ~</span>
              </div>
            </motion.div>
          </motion.h1>

          <motion.div
            className="hero-details"
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion || introStarted ? 'visible' : 'hidden'}
            variants={{
              hidden: { y: 12, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <p className="hero-positioning">
              Where technology meets <br></br> product thinking.
            </p>
          </motion.div>
          <motion.div
            className="hero-details-2"
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion || introStarted ? 'visible' : 'hidden'}
            variants={{
              hidden: { y: 12, opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            <a href="#projects" className="hero-work-link">
              Explore Work <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </div>
      </section>

      <section className="work-shell" id="projects">
        <div className="container work-container">
          <div className="work-heading" data-reveal="left">
            <p className="eyebrow">01 — Selected work</p>
            <h2>Ideas, made tangible.</h2>
            <a href="#about" className="work-about-link">
              A little about how I work <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="project-list" aria-label="Selected projects">
            {featuredProjects.map((project, index) => (
              <article
                key={project.name}
                className="project-row"
                data-reveal="right"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <span className="project-index">0{index + 1}</span>
                <Link
                  to={`/projects/${project.slug ?? 'e-commerce'}`}
                  className="arrow-link project-row-link"
                >
                  <h3>{project.name}</h3>
                  <LinkArrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="about">
        <div className="container">
          <div className="section-heading" data-reveal="left">
            <p className="eyebrow">About</p>
            <h2>Technology shaped by product thinking.</h2>
          </div>
          <div className="about-grid">
            <p data-reveal="up">
              My work sits at the intersection of software development,
              problem-solving, and thoughtful execution. I care about what a
              product is trying to do, how it feels in real life, and how people
              collaborate to make it useful.
            </p>
            <p data-reveal="up" style={{ transitionDelay: '100ms' }}>
              I enjoy translating ideas into something tangible: writing code,
              thinking through priorities, and contributing to the kind of
              environments where good work can happen with clarity and momentum.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell" id="community">
        <div className="container community-layout">
          <div className="section-heading narrow" data-reveal="left">
            <p className="eyebrow">Community &amp; experience</p>
            <h2>Building with people, not just in isolation.</h2>
          </div>

          <div className="insight-stack">
            <div className="insight-item" data-reveal="up">
              <span>Product thinking</span>
              <p>
                I like understanding the why behind the build and the trade-offs
                that shape it.
              </p>
            </div>
            <div className="insight-item" data-reveal="up" style={{ transitionDelay: '90ms' }}>
              <span>Collaboration</span>
              <p>
                Strong work often grows from good conversations, shared clarity,
                and purposeful teamwork.
              </p>
            </div>
            <div className="insight-item" data-reveal="up" style={{ transitionDelay: '180ms' }}>
              <span>Technology communities</span>
              <p>
                I value the spaces where people learn, share ideas, and build
                better systems together.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

const projectPageReveals: ScrollReveal[] = [
  {
    trigger: '.projects-intro',
    targets: '.projects-intro > *',
    from: { x: -14, y: 10 },
    stagger: 0.08,
  },
  {
    trigger: '.project-grid',
    targets: '.project-card-media',
    from: {
      y: 0,
      clipPath: 'inset(0 0 100% 0)',
    },
    to: { clipPath: 'inset(0 0 0% 0)' },
    stagger: 0.1,
    start: 'top 84%',
  },
  {
    trigger: '.project-grid',
    targets: '.project-card-caption > *',
    from: { y: 16 },
    stagger: 0.07,
    start: 'top 84%',
  },
  {
    trigger: '.projects-contact-shell',
    targets: '.projects-closing-panel > *',
    from: { y: 16 },
    stagger: 0.08,
  },
]

function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('All')
  const revealScopeRef = useRef<HTMLElement | null>(null)
  useGsapScrollReveals(revealScopeRef, projectPageReveals, selectedCategory)

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <main ref={revealScopeRef} className="page-shell projects-shell">
      <section className="section-shell projects-intro-shell">
        <div className="container projects-intro">
          <p className="eyebrow">Portfolio</p>
          <h1>Things I've built</h1>
        </div>
      </section>

      <section className="projects-list-shell">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Project filters">
            {projectCategories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  selectedCategory === category
                    ? 'filter-button active'
                    : 'filter-button'
                }
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div
            className="project-grid"
            key={selectedCategory}
            aria-live="polite"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}

function RouteScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(location.hash)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      })
      return
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname, location.hash])

  return null
}

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introStarted, setIntroStarted] = useState(false)
  const [introCurtainComplete, setIntroCurtainComplete] = useState(false)
  const [introHeroComplete, setIntroHeroComplete] = useState(false)
  const appContentRef = useRef<HTMLDivElement | null>(null)
  const handleIntroExitStart = useCallback(() => {
    setIntroStarted(true)
  }, [])
  const handleIntroComplete = useCallback(() => {
    setIntroCurtainComplete(true)
  }, [])
  const handleHeroEntranceComplete = useCallback(() => {
    setIntroHeroComplete(true)
  }, [])

  useEffect(() => {
    if (introCurtainComplete && introHeroComplete) {
      setShowIntro(false)
    }
  }, [introCurtainComplete, introHeroComplete])

  return (
    <BrowserRouter>
      <RouteScrollManager />
      <div
        ref={appContentRef}
        className="app-content"
        inert={showIntro}
        aria-hidden={showIntro}
      >
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                introStarted={introStarted}
                onHeroEntranceComplete={handleHeroEntranceComplete}
              />
            }
          />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route
            path="/community/event/:eventSlug"
            element={<CommunityDetailPage />}
          />
          <Route
            path="/community/:communitySlug/:eventSlug"
            element={<CommunityDetailPage />}
          />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="*" element={<PlaceholderPage title="Page not found" />} />
        </Routes>
        <PageEnd />
      </div>
      {showIntro && (
        <IntroLoader
          onExitStart={handleIntroExitStart}
          onComplete={handleIntroComplete}
        />
      )}
    </BrowserRouter>
  )
}

export default App

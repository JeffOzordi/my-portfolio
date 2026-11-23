import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Navigation } from './components/Navigation'
import { LinkArrow } from './components/LinkArrow'
import { ProjectCard } from './components/ProjectCard'
import { ProjectDetailPage } from './components/ProjectDetailPage'
import { IntroLoader } from './components/IntroLoader'
import { CommunityPage } from './components/CommunityPage'
import { CommunityDetailPage } from './components/CommunityDetailPage'
import {
  featuredProjects,
  projectCategories,
  projects,
  socialLinks,
  type ProjectFilter,
} from './data/portfolio'
import {
  useGsapScrollReveals,
  useScrollReveals,
  type ScrollReveal,
} from './hooks/useScrollReveals'
import portraitImage from './assets/me-cutout.png'

gsap.registerPlugin(ScrollTrigger)

const currentYear = new Date().getFullYear()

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

function ContactCta() {
  const [isExpanded, setIsExpanded] = useState(false)
  const isTouchDevice =
    typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches

  const handleMainClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isTouchDevice || isExpanded) {
      return
    }

    event.preventDefault()
    setIsExpanded(true)
  }

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget as Node | null

    if (nextTarget && event.currentTarget.contains(nextTarget)) {
      return
    }

    setIsExpanded(false)
  }

  return (
    <div
      className={`contact-cta-group${isExpanded ? ' expanded' : ''}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
      onFocus={() => setIsExpanded(true)}
      onBlur={handleBlur}
      aria-expanded={isExpanded}
    >
      <a
        className="primary-button arrow-link"
        onClick={handleMainClick}
      >
        Start a conversation
      </a>

      <a
        href="https://wa.me/2349133644912"
        target="_blank"
        rel="noopener noreferrer"
        className="primary-button contact-cta-option"
        aria-label="Open WhatsApp chat"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="contact-cta-icon">
          <path
            d="M12.04 2.5A9.48 9.48 0 0 0 3.1 15.53L2.2 21l5.62-1.52a9.48 9.48 0 1 0 4.22-16.98Zm0 17.36a7.83 7.83 0 0 1-3.98-1.09l-.28-.17-3.33.9.89-3.25-.18-.33a7.84 7.84 0 1 1 6.88 3.94Zm4.36-5.8c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.17.24-.66.78-.8.94-.15.16-.3.18-.55.06-.24-.12-1.02-.38-1.95-1.21-.72-.64-1.21-1.43-1.35-1.67-.14-.24-.02-.37.1-.49.1-.1.24-.27.37-.4.12-.13.16-.24.24-.39.08-.15.04-.28-.02-.39-.06-.12-.54-1.29-.74-1.75-.2-.46-.4-.39-.54-.39h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2.02 0 1.2.86 2.34.98 2.5.12.16 1.68 2.57 4.08 3.6.57.25 1.02.4 1.37.51.57.18 1.09.16 1.5.1.46-.07 1.41-.58 1.61-1.14.2-.56.2-1.03.14-1.14-.07-.11-.22-.18-.46-.3Z"
            fill="currentColor"
          />
        </svg>
        WhatsApp
      </a>

      <a
        href="mailto:jeffozordi@gmail.com"
        className="primary-button contact-cta-option"
        aria-label="Send an email"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="contact-cta-icon">
          <path
            d="M3 6.75A2.75 2.75 0 0 1 5.75 4h12.5A2.75 2.75 0 0 1 21 6.75v10.5A2.75 2.75 0 0 1 18.25 20H5.75A2.75 2.75 0 0 1 3 17.25V6.75Zm2.2-.75 6.8 5.18 6.8-5.18H5.2Zm13.55 2.09-6.2 4.71a1 1 0 0 1-1.1 0L5.25 8.09v9.16c0 .41.34.75.75.75h12.5c.41 0 .75-.34.75-.75V8.09Z"
            fill="currentColor"
          />
        </svg>
        Email
      </a>
    </div>
  )
}

function HomePage({ introStarted }: { introStarted: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  useScrollReveals(containerRef)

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

        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .fromTo(
            '.hero-portrait',
            { clipPath: 'inset(100% 0 0 0)' },
            {
              clipPath: 'inset(0% 0 0 0)',
              duration: 1.15,
              ease: 'power3.inOut',
            },
          )
          .fromTo(
            '.hero-marquee',
            {
              x: compact ? 18 : 32,
              y: 12,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              immediateRender: false,
            },
            '-=0.55',
          )
          .fromTo(
            '.hero-topline, .hero-details > *',
            {
              y: 12,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.08,
              immediateRender: false,
            },
            '-=0.45',
          )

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
          <div className="hero-portrait">
            <img
              src={portraitImage}
              alt="Ozordi Jefferson standing with arms crossed"
            />
          </div>

          <div className="hero-topline">
            <p>Software | Products | Community</p>
          </div>

          <h1 className="hero-name" aria-label="Ozordi Jefferson">
            <div className="hero-marquee">
              <div className="hero-marquee-track" aria-hidden="true">
                <span>Ozordi Jefferson ~</span>
                <span> Ozordi Jefferson ~</span>
              </div>
            </div>
          </h1>

          <div className="hero-details">
            <p className="hero-positioning">
              Where technology meets product thinking.
            </p>
          </div>
          <div className="hero-details-2">
            <a href="#projects" className="hero-work-link">
              Explore Work <span aria-hidden="true">↓</span>
            </a>
          </div>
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

      <section className="section-shell" id="contact">
        <div className="container">
          <div className="closing-panel">
            <p className="eyebrow" data-reveal="up">Connect</p>
            <h2 data-reveal="up" style={{ transitionDelay: '70ms' }}>Let&apos;s build something thoughtful.</h2>
            <p data-reveal="up" style={{ transitionDelay: '140ms' }}>
              If you&apos;re working on something meaningful, collaborating with
              people who care, or looking for someone who can move between ideas
              and execution, I&apos;d love to connect.
            </p>
            <div data-reveal="up" style={{ transitionDelay: '210ms' }}>
              <ContactCta />
            </div>
            <ul className="social-links" aria-label="Social links" data-reveal="up" style={{ transitionDelay: '280ms' }}>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="arrow-link"
                  >
                    {link.label}
                    <LinkArrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Link to="/">Ozordi Jefferson</Link>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {['Home', 'Projects', 'Community', 'Experience'].map((label, index) => {
              const route = ['/', '/projects', '/community', '/experience'][index]
              return (
                <Link key={label} to={route} className="arrow-link">
                  {label}
                  {/* <LinkArrow /> */}
                </Link>
              )
            })}
          </nav>
          <p>© {currentYear} Ozordi Jefferson</p>
        </div>
      </footer>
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

      <section className="section-shell" id="contact">
        <div className="container">
          <div className="closing-panel">
            <p className="eyebrow" data-reveal="up">Connect</p>
            <h2 data-reveal="up" style={{ transitionDelay: '70ms' }}>Let&apos;s build something thoughtful.</h2>
            <p data-reveal="up" style={{ transitionDelay: '140ms' }}>
              If you&apos;re working on something meaningful, collaborating with
              people who care, or looking for someone who can move between ideas
              and execution, I&apos;d love to connect.
            </p>
            <div data-reveal="up" style={{ transitionDelay: '210ms' }}>
              <ContactCta />
            </div>
            <ul className="social-links" aria-label="Social links" data-reveal="up" style={{ transitionDelay: '280ms' }}>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="arrow-link"
                  >
                    {link.label}
                    <LinkArrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <Link to="/">Ozordi Jefferson</Link>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {['Home', 'Projects', 'Community', 'Experience'].map((label, index) => {
              const route = ['/', '/projects', '/community', '/experience'][index]
              return (
                <Link key={label} to={route} className="arrow-link">
                  {label}
                  {/* <LinkArrow /> */}
                </Link>
              )
            })}
          </nav>
          <p>© {currentYear} Ozordi Jefferson</p>
        </div>
      </footer>

    </main>
  )
}

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introStarted, setIntroStarted] = useState(false)
  const appContentRef = useRef<HTMLDivElement | null>(null)
  const handleIntroExitStart = useCallback(() => {
    setIntroStarted(true)
  }, [])
  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
  }, [])

  return (
    <BrowserRouter>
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
            element={<HomePage introStarted={introStarted} />}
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
          <Route path="/experience" element={<PlaceholderPage title="Experience" />} />
          <Route path="*" element={<PlaceholderPage title="Page not found" />} />
        </Routes>
      </div>
      {showIntro && (
        <IntroLoader
          contentRef={appContentRef}
          onExitStart={handleIntroExitStart}
          onComplete={handleIntroComplete}
        />
      )}
    </BrowserRouter>
  )
}

export default App

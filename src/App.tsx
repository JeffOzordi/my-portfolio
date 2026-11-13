import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { Navigation } from './components/Navigation'
import { ProjectCard } from './components/ProjectCard'
import { ProjectDetailPage } from './components/ProjectDetailPage'
import {
  featuredProjects,
  projectCategories,
  projects,
  socialLinks,
  type ProjectFilter,
} from './data/portfolio'
import portraitImage from './assets/me-cutout.png'

gsap.registerPlugin(ScrollTrigger)

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="page-shell">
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

function HomePage() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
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

        const revealSection = (
          trigger: string,
          targets: string,
          stagger = 0,
        ) => {
          gsap.fromTo(
            targets,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              stagger,
              ease: 'power2.out',
              immediateRender: false,
              scrollTrigger: {
                trigger,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            },
          )
        }

        revealSection('.work-shell', '.work-heading > *, .project-row', 0.07)
        revealSection('#about', '#about .section-heading, #about .about-grid > *', 0.1)
        revealSection(
          '#community',
          '#community .section-heading, #community .insight-item',
          0.1,
        )
        revealSection('#contact', '#contact .closing-panel > *', 0.08)
      },
    )

    return () => media.revert()
  }, [])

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
            <div className="hero-marquee-track" aria-hidden="true">
              <span>Ozordi Jefferson</span>
              <span>Ozordi Jefferson</span>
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
          <div className="work-heading">
            <p className="eyebrow">01 — Selected work</p>
            <h2>Ideas, made tangible.</h2>
            <a href="#about" className="work-about-link">
              A little about how I work <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="project-list" aria-label="Selected projects">
            {featuredProjects.map((project, index) => (
              <article key={project.name} className="project-row">
                <span className="project-index">0{index + 1}</span>
                <Link to={`/projects/${projects[index]?.slug ?? 'e-commerce'}`}>
                  <h3>{project.name}</h3>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell" id="about">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>Technology shaped by product thinking.</h2>
          </div>
          <div className="about-grid">
            <p>
              My work sits at the intersection of software development,
              problem-solving, and thoughtful execution. I care about what a
              product is trying to do, how it feels in real life, and how people
              collaborate to make it useful.
            </p>
            <p>
              I enjoy translating ideas into something tangible: writing code,
              thinking through priorities, and contributing to the kind of
              environments where good work can happen with clarity and momentum.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell" id="community">
        <div className="container community-layout">
          <div className="section-heading narrow">
            <p className="eyebrow">Community &amp; experience</p>
            <h2>Building with people, not just in isolation.</h2>
          </div>

          <div className="insight-stack">
            <div className="insight-item">
              <span>Product thinking</span>
              <p>
                I like understanding the why behind the build and the trade-offs
                that shape it.
              </p>
            </div>
            <div className="insight-item">
              <span>Collaboration</span>
              <p>
                Strong work often grows from good conversations, shared clarity,
                and purposeful teamwork.
              </p>
            </div>
            <div className="insight-item">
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
            <p className="eyebrow">Connect</p>
            <h2>Let&apos;s build something thoughtful.</h2>
            <p>
              If you&apos;re working on something meaningful, collaborating with
              people who care, or looking for someone who can move between ideas
              and execution, I&apos;d love to connect.
            </p>
            <div className="cta-row">
              <a
                href="https://www.linkedin.com/in/jefferson-ozordi-39182b37a/"
                target="_blank"
                rel="noreferrer"
                className="primary-button"
              >
                Start a conversation
              </a>
            </div>
            <ul className="social-links" aria-label="Social links">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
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
                <Link key={label} to={route}>
                  {label}
                </Link>
              )
            })}
          </nav>
          <p>© {new Date().getFullYear()} Ozordi Jefferson</p>
        </div>
      </footer>
    </main>
  )
}

function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('All')

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === selectedCategory)

  return (
    <main className="page-shell projects-shell">
      <section className="section-shell projects-intro-shell">
        <div className="container projects-intro">
          <p className="eyebrow">Portfolio</p>
          <h1>Things I've built</h1>
        </div>
      </section>

      <section className="projects-list-shell">
        <div className="container">
          <div className="filter-bar" role="tablist" aria-label="Project filters">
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

          <div className="project-grid" aria-live="polite">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell projects-contact-shell">
        <div className="container">
          <div className="closing-panel projects-closing-panel">
            <p className="eyebrow">Next step</p>
            <h2>Have a project in mind? Let&apos;s talk.</h2>
            <a
              href="https://www.linkedin.com/in/jefferson-ozordi-39182b37a/"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Start a conversation
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/community" element={<PlaceholderPage title="Community" />} />
        <Route path="/experience" element={<PlaceholderPage title="Experience" />} />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

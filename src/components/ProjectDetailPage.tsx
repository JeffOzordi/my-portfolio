import { Link, useParams } from 'react-router-dom'
import { useRef } from 'react'

import { projects } from '../data/portfolio'
import { LinkArrow } from './LinkArrow'
import {
  useGsapScrollReveals,
  type ScrollReveal,
} from '../hooks/useScrollReveals'

const projectDetailReveals: ScrollReveal[] = [
  {
    trigger: '.case-study-hero',
    targets: '.case-study-hero-copy > *',
    from: { x: -14, y: 10 },
    stagger: 0.07,
  },
  {
    trigger: '.case-study-hero',
    targets: '.case-study-hero-image',
    from: {
      y: 0,
      clipPath: 'inset(0 0 100% 0)',
      scale: 1.03,
      transformOrigin: 'center bottom',
    },
    to: { clipPath: 'inset(0 0 0% 0)', scale: 1 },
    start: 'top 78%',
  },
  {
    trigger: '.case-study-main',
    targets: '.case-study-sidebar .info-block',
    from: { x: -16, y: 0 },
    stagger: 0.08,
    start: 'top 82%',
  },
  {
    trigger: '.case-study-main',
    targets: '.case-study-section',
    from: { y: 18 },
    stagger: 0.09,
    start: 'top 82%',
  },
  {
    trigger: '.gallery-grid',
    targets: '.gallery-item img',
    from: {
      y: 0,
      clipPath: 'inset(0 0 100% 0)',
      scale: 1.03,
      transformOrigin: 'center bottom',
    },
    to: { clipPath: 'inset(0 0 0% 0)', scale: 1 },
    stagger: 0.08,
    start: 'top 86%',
  },
  {
    trigger: '.case-study-footer',
    targets: '.project-navigation > *',
    from: { y: 14 },
    stagger: 0.08,
  },
]

export function ProjectDetailPage() {
  const { slug } = useParams()
  const revealScopeRef = useRef<HTMLElement | null>(null)
  useGsapScrollReveals(revealScopeRef, projectDetailReveals, slug)
  const projectIndex = projects.findIndex((project) => project.slug === slug)

  if (projectIndex === -1) {
    return (
      <main className="page-shell">
        <section className="section-shell">
          <div className="container">
            <div className="placeholder-panel">
              <p className="eyebrow">Portfolio</p>
              <h2>Project not found.</h2>
              <p>That project is not available in the current archive.</p>
              <Link
                to="/projects"
                className="secondary-button project-return-link arrow-link"
              >
                Return to projects
                <LinkArrow />
              </Link>
            </div>
          </div>
        </section>
      </main>
    )
  }

  const project = projects[projectIndex]
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  return (
    <main ref={revealScopeRef} className="page-shell case-study-shell">
      <section className="case-study-hero">
        <div className="container">
          <Link to="/projects" className="case-study-back arrow-link">
            <span aria-hidden="true">←</span>
            All work
          </Link>

          <div className="case-study-hero-copy">
            <p className="eyebrow">{project.title}, {project.year}</p>
            <h1>{project.title}</h1>
            <p className="case-study-summary">{project.shortDescription}</p>
          </div>

          <div className="case-study-meta">
            <span>
              <strong>Category</strong>
              {project.category}
            </span>
            <span>
              <strong>Year</strong>
              {project.year}
            </span>
            <span>
              <strong>Status</strong>
              {project.status}
            </span>
          </div>

          <div className="case-study-hero-image">
            <img
              src={project.coverImage}
              alt={`${project.title} project cover`}
            />
          </div>
        </div>
      </section>

      <section className="case-study-main">
        <div className="container case-study-content">
          <aside className="case-study-sidebar">
            <div className="info-block">
              <h3>Role</h3>
              <p>{project.role}</p>
            </div>

            <div className="info-block">
              <h3>Technologies</h3>
              <ul>
                {project.technologies.map((technology, index) => (
                  <li key={`${technology}-${index}`}>{technology}</li>
                ))}
              </ul>
            </div>

            <div className="info-block">
              <h3>Tools</h3>
              <ul>
                {project.tools.map((tool, index) => (
                  <li key={`${tool}-${index}`}>{tool}</li>
                ))}
              </ul>
            </div>

            <div className="info-block info-block-links">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-button arrow-link"
                >
                  Visit Live Site
                  <LinkArrow />
                </a>
              ) : null}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="arrow-link"
                >
                  View GitHub
                  <LinkArrow />
                </a>
              ) : null}
            </div>
          </aside>

          <div className="case-study-body">
            <article className="case-study-section">
              <p className="section-label">Overview</p>
              <h2>{project.overview}</h2>
            </article>

            <article className="case-study-section">
              <p className="section-label">The challenge</p>
              <p>{project.challenge}</p>
            </article>

            <article className="case-study-section">
              <p className="section-label">My approach</p>
              <p>{project.approach}</p>
            </article>

            <article className="case-study-section">
              <p className="section-label">Implementation</p>
              <p>{project.implementation}</p>
            </article>

            <article className="case-study-section">
              <p className="section-label">Outcome &amp; learning</p>
              <p>{project.outcome}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="case-study-gallery-section">
        <div className="container">
          <div className="case-study-gallery-heading">
            <p className="eyebrow">Project gallery</p>
            <h2>{project.title}</h2>
          </div>
          <div className="gallery-grid">
            {project.gallery.map((image, index) => (
              <figure
                className="gallery-item"
                key={`${project.slug}-gallery-${index}`}
              >
                <img
                  src={image}
                  alt={`${project.title} project gallery image ${index + 1}`}
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="case-study-footer">
        <div className="container project-navigation">
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.slug}`}
              className="project-nav-link previous arrow-link"
            >
              <span className="project-nav-label">
                Previous project
                <LinkArrow />
              </span>
              <span>{previousProject.title}</span>
            </Link>
          ) : (
            <span className="project-nav-placeholder">Previous project</span>
          )}

          <Link
            to="/projects"
            className="secondary-button project-return-link arrow-link"
          >
            Back to projects
            <LinkArrow />
          </Link>

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.slug}`}
              className="project-nav-link next arrow-link"
            >
              <span className="project-nav-label">
                Next project
                <LinkArrow />
              </span>
              <span>{nextProject.title}</span>
            </Link>
          ) : (
            <span className="project-nav-placeholder">Next project</span>
          )}
        </div>
      </section>
    </main>
  )
}

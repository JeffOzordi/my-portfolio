import { Link, useParams } from 'react-router-dom'

import { projects } from '../data/portfolio'

export function ProjectDetailPage() {
  const { slug } = useParams()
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
              <Link to="/projects" className="secondary-button project-return-link">
                Return to projects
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
    <main className="page-shell case-study-shell">
      <section className="case-study-hero">
        <div className="container case-study-hero-inner">
          <div className="case-study-hero-copy">
            <p className="eyebrow">{project.category}</p>
            <h1>{project.title}</h1>
            <p className="case-study-summary">{project.shortDescription}</p>
            <div className="case-study-meta">
              <span>
                <strong>Year</strong>
                {project.year}
              </span>
              <span>
                <strong>Status</strong>
                {project.status}
              </span>
            </div>
          </div>

          <div className="case-study-hero-image">
            <img src={project.coverImage} alt={`${project.title} cover`} />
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
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>

            <div className="info-block">
              <h3>Tools</h3>
              <ul>
                {project.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>

            <div className="info-block info-block-links">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  Visit live project
                </a>
              ) : null}
              {project.githubUrl ? (
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  View GitHub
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

            <article className="case-study-section">
              <p className="section-label">Project gallery</p>
              <div className="gallery-grid">
                {project.gallery.map((image, index) => (
                  <div className="gallery-item" key={`${project.slug}-gallery-${index}`}>
                    <img src={image} alt={`${project.title} gallery image ${index + 1}`} />
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="case-study-footer">
        <div className="container project-navigation">
          {previousProject ? (
            <Link to={`/projects/${previousProject.slug}`} className="project-nav-link previous">
              Previous project
              <span>{previousProject.title}</span>
            </Link>
          ) : (
            <span className="project-nav-placeholder">Previous project</span>
          )}

          <Link to="/projects" className="secondary-button project-return-link">
            Back to projects
          </Link>

          {nextProject ? (
            <Link to={`/projects/${nextProject.slug}`} className="project-nav-link next">
              Next project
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

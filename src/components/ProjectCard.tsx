import { Link } from 'react-router-dom'

import type { Project } from '../data/portfolio'
import { LinkArrow } from './LinkArrow'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="project-card arrow-link"
      aria-label={`Read more about ${project.title}`}
    >
      <div className="project-card-media">
        <img
          src={project.coverImage}
          alt={`${project.title} project preview`}
        />
      </div>

      <div className="project-card-caption">
        <div className="project-card-title">
          <h3>{project.title}</h3>
          <LinkArrow />
        </div>
        <div className="project-card-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>
        <p className="project-card-description">{project.shortDescription}</p>
      </div>
    </Link>
  )
}

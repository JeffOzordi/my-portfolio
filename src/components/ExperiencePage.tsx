import { useRef } from 'react'
import { useGsapScrollReveals, type ScrollReveal } from '../hooks/useScrollReveals'
import { CvDownload } from './CvDownload'
import { LinkArrow } from './LinkArrow'

type Experience = {
  date: string
  location: string
  organization: string
  role: string
  description: string
  contributions: string[]
  technologies: string[]
  links?: Array<{ label: string; href: string }>
}

const experiences: Experience[] = [
  {
    date: 'November 2026 – Present',
    location: 'Nigeria',
    organization: 'Credence',
    role: 'Front-End Engineer',
    description:
      'Credence is a business credit-management platform being built to help businesses manage debtors, monitor outstanding obligations and improve credit-management processes.',
    contributions: [
      'Building frontend interfaces and workflows with React and TypeScript.',
      'Integrating FastAPI services and managing application data and server state.',
      'Implementing authentication, business onboarding and dashboard experiences.',
      'Working across product requirements and backend contracts to deliver usable business functionality.',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'TanStack Query',
      'Axios',
      'React Router',
      'FastAPI',
      'SQLAlchemy',
      'JWT',
    ],
     links: [
      { label: 'Visit Credence', href: 'https://credence-front-end.vercel.app/' },
    ],
  },
  {
    date: 'January 2026 – Present',
    location: 'Covenant University',
    organization: 'Hebron Startup Lab',
    role: 'Technical Project Manager',
    description:
      'A community platform and startup ecosystem supporting builders as they develop ideas, coordinate work and turn entrepreneurial initiatives into tangible projects.',
    contributions: [
      'Coordinated delivery of HSL Hub by translating community and product needs into actionable work.',
      'Created clearer structures for communication, task ownership and progress tracking.',
      'Supported technical contributors while maintaining product direction, priorities and momentum.',
      'Contributed to operational organization across the startup community and its programs.',
    ],
    technologies: ['Notion', 'Figma', 'Google Workspace', 'Telegram'],
    links: [
      { label: 'Visit HSL Hub', href: 'https://hsl-hub-lime.vercel.app/' },
    ],
  },
]

const experienceReveals: ScrollReveal[] = [
  {
    trigger: '.experience-intro',
    targets: '.experience-intro > *',
    from: { x: -14, y: 10 },
    stagger: 0.07,
  },
  {
    trigger: '.experience-list',
    targets: '.experience-entry',
    from: { y: 24 },
    stagger: 0.12,
  },
]

export function ExperiencePage() {
  const revealScopeRef = useRef<HTMLElement | null>(null)
  useGsapScrollReveals(revealScopeRef, experienceReveals)

  return (
    <main ref={revealScopeRef} className="page-shell experience-shell">
      <section className="section-shell experience-intro-shell">
        <div className="container experience-intro">
          <div>
            <p className="eyebrow">Experience</p>
            <h1>Where I&apos;ve contributed.</h1>
          </div>
          <div className="experience-intro-side">
            <p>
              Work across software products, technical projects and startup
              communities—where ownership, coordination and product thinking meet.
            </p>
            <CvDownload />
          </div>
        </div>
      </section>

      <section className="experience-list-shell">
        <div className="container experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-entry" key={experience.organization}>
              <div className="experience-index">0{index + 1}</div>
              <div className="experience-meta">
                <p>{experience.date}</p>
                <p>{experience.location}</p>
              </div>
              <div className="experience-content">
                <h2>{experience.organization}</h2>
                <p className="experience-role">{experience.role}</p>
                <p className="experience-description">{experience.description}</p>
                <ul className="experience-contributions">
                  {experience.contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
                <ul className="experience-technologies" aria-label="Technologies">
                  {experience.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
                {experience.links?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="experience-link arrow-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <LinkArrow />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

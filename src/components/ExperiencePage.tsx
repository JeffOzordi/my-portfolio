import { motion, useReducedMotion } from 'framer-motion'
import './ExperiencePage.css'

type ExperienceEntry = {
  period: string
  location: string
  role: string
  organization: string
  link: string;
  description: string
  contributions: string[]
  technologies: string[]
}

const experiences: ExperienceEntry[] = [
  {
    period: 'February 2026 – Present',
    location: 'Covenant University, Ota, Ogun State, Nigeria',
    role: 'Technical Project Manager',
    organization: 'Hebron Startup Lab (HSL)',
    link: 'https://hebronstartuplab.vercel.app/',
    description:
      'Hebron Startup Lab (HSL) is a university-based startup incubator focused on supporting founders and developing startup talent.',
    contributions: [
      'Led the development of HSL Hub V1.0.0, a full-stack platform enabling members to create profiles, discover and join startups, collaborate with teams and manage tasks.',
      'Contributed to frontend development using React, TypeScript and Tailwind CSS while supervising a five-developer team during a four-week sprint.',
      'Managed development standups, coordinated team workflows and facilitated cross-functional integration to deliver a functional MVP.',
    ],
    technologies: ['Notion', 'Figma', 'Google Workspace', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    period: 'August 2026 – Present',
    location: 'Lagos, Nigeria',
    role: 'Front-End Engineer',
    organization: 'Echo',
    link: 'https://www.echo-ng.com/',
    description:
      'A social impact platform that helps leaders gather feedback from their communities and rewards positive action.',
    contributions: [
      'Develop and maintain responsive user interfaces connecting a student body of 8,000+ directly with school management, in React, TypeScript, Tailwind CSS and Framer Motion.',
      'Architect reusable React components and implement type-safe form validation with Zod to improve application maintainability and UI consistency.',
      'Optimise client-side data fetching and API state management using TanStack Query, leveraging caching and synchronisation to improve application responsiveness.',
      'Worked with product designers and backend engineers in agile cycles to turn requirements into shipped features.'
    ],
    technologies: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Framer Motion',
      'Zod',
      'TanStack Query',
    ],
  },
]

const revealEase = [0.22, 1, 0.36, 1] as const

const entryVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.075 },
  },
}

const itemVariants = {
  hidden: { y: 12, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.48, ease: revealEase },
  },
}

export function ExperiencePage() {
  const reduceMotion = useReducedMotion()
  const initial = reduceMotion ? false : 'hidden'

  return (
    <main className="page-shell experience-page">
      <section
        className="experience-intro"
        aria-labelledby="experience-heading"
      >
        <div className="experience-container">
          <motion.div
            className="experience-intro-copy"
            initial={initial}
            animate={reduceMotion ? undefined : 'visible'}
            variants={entryVariants}
          >
            <motion.h1 id="experience-heading" variants={itemVariants}>
              Experience
            </motion.h1>
            <motion.p variants={itemVariants}>
              Where I&apos;ve contributed to products and teams, and the work I
              owned along the way.
            </motion.p>
            <motion.a
              className="experience-resume"
              href="/Jeff_Ozordi_Resume..pdf"
              target="_blank"
              rel="noreferrer"
              variants={itemVariants}
            >
              Full Résumé
              <span aria-hidden="true">↗</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section
        className="experience-list-section"
        aria-label="Professional experience"
      >
        <ol className="experience-list">
          {experiences.map((experience, index) => (
            <motion.li
              className="experience-entry"
              key={`${experience.role}-${index}`}
              initial={initial}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: 0.12 }}
              variants={entryVariants}
            >
              <motion.div
                className="experience-meta"
                variants={itemVariants}
              >
                <span className="experience-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="experience-meta-details">
                  <p>{experience.period}</p>
                  <p>{experience.location}</p>
                </div>
              </motion.div>

              <div className="experience-content">
                <motion.h2 variants={itemVariants}>
                  {experience.role}
                  <span className="experience-organization">
                   <a href={experience.link}>, {experience.organization}</a>
                  </span>
                </motion.h2>
                <motion.p
                  className="experience-description"
                  variants={itemVariants}
                >
                  {experience.description}
                </motion.p>

                <ul className="experience-contributions">
                  {experience.contributions.map((contribution) => (
                    <motion.li key={contribution} variants={itemVariants}>
                      {contribution}
                    </motion.li>
                  ))}
                </ul>

                <ul
                  className="experience-technologies"
                  aria-label="Technologies"
                >
                  {experience.technologies.map((technology, tagIndex) => (
                    <motion.li
                      key={`${technology}-${tagIndex}`}
                      variants={itemVariants}
                    >
                      {technology}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>
    </main>
  )
}

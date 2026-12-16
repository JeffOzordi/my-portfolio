import { motion, useReducedMotion } from 'framer-motion'
import './ExperiencePage.css'

type ExperienceEntry = {
  period: string
  location: string
  role: string
  organization: string
  description: string
  contributions: string[]
  technologies: string[]
}

const experiences: ExperienceEntry[] = [
  {
    period: 'Month YYYY – Present',
    location: 'City, Country',
    role: 'Role title',
    organization: 'Organisation name',
    description:
      'A short description of the organisation and the context for this role will appear here.',
    contributions: [
      'A concise summary of an achievement or responsibility will appear here.',
      'A second achievement or responsibility will appear here.',
      'A further contribution will appear here.',
    ],
    technologies: ['Technology', 'Framework', 'Tooling'],
  },
  {
    period: 'Month YYYY – Month YYYY',
    location: 'City, Country',
    role: 'Role title',
    organization: 'Organisation name',
    description:
      'A short description of the organisation and the context for this role will appear here.',
    contributions: [
      'A concise summary of an achievement or responsibility will appear here.',
      'A second achievement or responsibility will appear here.',
      'A further contribution will appear here.',
    ],
    technologies: ['Technology', 'Framework', 'Tooling'],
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
              Full résumé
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
                    , {experience.organization}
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

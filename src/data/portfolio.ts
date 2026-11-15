import projectPlaceholder from '../assets/project-placeholder.svg'

export type NavItem = {
  label: string
  to: string
}

export type ProjectItem = {
  name: string
  accent: string
  slug?: string
}

export type ProjectCategory = 'Full Applications' | 'Landing Pages'

export type Project = {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  year: string
  status: string
  shortDescription: string
  overview: string
  role: string
  technologies: string[]
  tools: string[]
  liveUrl?: string
  githubUrl?: string
  coverImage: string
  challenge: string
  approach: string
  implementation: string
  outcome: string
  gallery: string[]
}

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Community', to: '/community' },
  { label: 'Experience', to: '/experience' },
]

export const projectCategories = ['All', 'Full Applications', 'Landing Pages'] as const
export type ProjectFilter = (typeof projectCategories)[number]

export const projects: Project[] = [
  {
    id: 'e-commerce',
    slug: 'e-commerce',
    title: 'E-commerce',
    category: 'Full Applications',
    year: 'October 2026',
    status: 'Ongoing',
    shortDescription:
      'A full-stack-style e-commerce platform prototype built to explore modern web application development, product discovery and online shopping experiences.',
    overview:
      'An e-commerce application developed from the ground up as a practical exploration of building a modern online shopping experience.',
    role:
      'Sole developer. Independently planned and built the project, selected the dependencies and implemented the application.',
    technologies: ['Next.js', 'TypeScript', 'Chakra UI', 'Tailwind CSS', 'DummyJSON API'],
    tools: ['Vercel', 'GitHub', 'Google OAuth', 'DummyJSON API'],
    liveUrl: 'https://e-comm-psi-jet.vercel.app/',
    coverImage: projectPlaceholder,
    challenge:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    approach:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lobortis sem non fringilla luctus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    implementation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer suscipit pretium felis, vitae ultricies risus convallis ut. Nam fringilla scelerisque dolor, vel feugiat urna varius nec.',
    outcome:
      'The project provided practical experience with Next.js, Google OAuth and other tools in the Next.js ecosystem.',
    gallery: [projectPlaceholder, projectPlaceholder, projectPlaceholder],
  },
  {
    id: 'game-hub',
    slug: 'game-hub',
    title: 'Game Hub',
    category: 'Full Applications',
    year: 'August 2026',
    status: 'Completed',
    shortDescription:
      'A game discovery application that allows users to explore video games and browse information about titles and their platforms.',
    overview:
      'A game discovery platform for exploring titles, reading details and browsing by platform in a calm, readable interface.',
    role: 'Lorem ipsum.',
    technologies: ['React', 'TypeScript', 'Vite', 'Chakra UI', 'Axios', 'RAWG API'],
    tools: ['React Router', 'Axios', 'RAWG API', 'Vite'],
    liveUrl: 'https://my-game-hub-sable.vercel.app/',
    coverImage: projectPlaceholder,
    challenge:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    approach:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lobortis sem non fringilla luctus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    implementation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer suscipit pretium felis, vitae ultricies risus convallis ut. Nam fringilla scelerisque dolor, vel feugiat urna varius nec.',
    outcome:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nibh id facilisis tristique, justo odio tincidunt risus, id placerat ante nisl non purus.',
    gallery: [projectPlaceholder, projectPlaceholder, projectPlaceholder],
  },
  {
    id: 'credence',
    slug: 'credence',
    title: 'Credence',
    category: 'Full Applications',
    year: 'November 2026',
    status: 'Ongoing',
    shortDescription:
      'Credence is a business credit-management platform designed to help businesses manage debtors, monitor outstanding obligations and improve their credit-management processes.',
    overview:
      'Credence is a business credit-management platform designed to help businesses manage debtors and monitor outstanding obligations more clearly.',
    role: 'Frontend development.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'TanStack Query', 'Axios', 'React Router'],
    tools: ['FastAPI', 'Python', 'SQLAlchemy', 'JWT authentication', 'Argon2 password hashing'],
    coverImage: projectPlaceholder,
    challenge:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    approach:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lobortis sem non fringilla luctus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    implementation:
      'The frontend already includes authentication and business onboarding work, with the wider dashboard and debtor-management functionality being developed.',
    outcome:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nibh id facilisis tristique, justo odio tincidunt risus, id placerat ante nisl non purus.',
    gallery: [projectPlaceholder, projectPlaceholder, projectPlaceholder],
  },
  {
    id: 'echo',
    slug: 'echo',
    title: 'Echo',
    category: 'Full Applications',
    year: 'July 2026',
    status: 'Ongoing',
    shortDescription:
      'Echo is a civic-tech platform that gives university students a structured channel to raise issues, propose solutions and rally support.',
    overview:
      'Echo is a civic-tech platform created to help students raise issues and coordinate support around them in a more structured way.',
    role: 'Primarily code refactoring.',
    technologies: ['Lorem ipsum', 'Lorem ipsum'],
    tools: ['Lorem ipsum', 'Lorem ipsum'],
    liveUrl: 'https://www.echo-ng.com/',
    coverImage: projectPlaceholder,
    challenge:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    approach:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lobortis sem non fringilla luctus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    implementation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer suscipit pretium felis, vitae ultricies risus convallis ut. Nam fringilla scelerisque dolor, vel feugiat urna varius nec.',
    outcome:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nibh id facilisis tristique, justo odio tincidunt risus, id placerat ante nisl non purus.',
    gallery: [projectPlaceholder, projectPlaceholder, projectPlaceholder],
  },
  {
    id: 'roots-impact-bridge',
    slug: 'roots-impact-bridge',
    title: 'Roots Impact Bridge',
    category: 'Landing Pages',
    year: 'August 2026',
    status: 'Lorem ipsum',
    shortDescription:
      'Roots Impact Bridge is a trust platform connecting people who want to support community development with verified community projects.',
    overview:
      'A trust platform designed to connect supporters with verified community development projects and visible progress reporting.',
    role: 'Lorem ipsum.',
    technologies: ['Lorem ipsum'],
    tools: ['Lorem ipsum', 'Lorem ipsum'],
    liveUrl: 'https://www.rootsimpactbridge.org/',
    coverImage: projectPlaceholder,
    challenge:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    approach:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lobortis sem non fringilla luctus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    implementation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer suscipit pretium felis, vitae ultricies risus convallis ut. Nam fringilla scelerisque dolor, vel feugiat urna varius nec.',
    outcome:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nibh id facilisis tristique, justo odio tincidunt risus, id placerat ante nisl non purus.',
    gallery: [projectPlaceholder, projectPlaceholder, projectPlaceholder],
  },
    {
    id: 'stackit',
    slug: 'stackit',
    title: 'Stackit',
    category: 'Landing Pages',
    year: 'May 2026',
    status: 'Lorem ipsum',
    shortDescription:
      'A landing page for Stackit, a pastry and mobile food-catering business based in Abuja.',
    overview:
      'A landing page for a local catering and pastry business focused on event service, deliveries and curated food experiences.',
    role: 'Lorem ipsum.',
    technologies: ['Lorem ipsum'],
    tools: ['Lorem ipsum', 'Lorem ipsum'],
    liveUrl: 'https://stackit-ng-lac.vercel.app/',
    coverImage: projectPlaceholder,
    challenge:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    approach:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur lobortis sem non fringilla luctus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
    implementation:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer suscipit pretium felis, vitae ultricies risus convallis ut. Nam fringilla scelerisque dolor, vel feugiat urna varius nec.',
    outcome:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nibh id facilisis tristique, justo odio tincidunt risus, id placerat ante nisl non purus.',
    gallery: [projectPlaceholder, projectPlaceholder, projectPlaceholder],
  },
]

export const featuredProjects: ProjectItem[] = projects
  .slice(0, 5)
  .map((project) => ({
    name: project.title,
    accent: 'Selected project',
    slug: project.slug,
  }))

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jefferson-ozordi-39182b37a/' },
  { label: 'GitHub', href: 'https://github.com/JeffOzordi/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
]

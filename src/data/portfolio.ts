import ecomm_page1 from "../assets/ecomm_page1.png";
import ecomm_page2 from "../assets/ecomm_page2.png";
import ecomm_filter from "../assets/ecomm_filter.png";
import gamehub_page1 from "../assets/gamehub_page1.png";
import credence_dashboard from "../assets/credence_dashboard.png";
import credence_login from "../assets/credence_login.png";
import credence_onboard from "../assets/credence_onboard.png";
import echo_login from "../assets/echo_login.png";
import echo_page1 from "../assets/echo_page1.png";
import echo_page2 from "../assets/echo_page2.png";
import stackit_page1 from "../assets/stackit_page1.png";
import stackit_page2 from "../assets/stackit_page2.png";
import stackit_page3 from "../assets/stackit_page3.png";
import rootsimpactbridge_page1 from "../assets/rootsimpactbridge_page1.png";
import rootsimpactbridge_page2 from "../assets/rootsimpactbridge_page2.png";
import rootsimpactbridge_page3 from "../assets/rootsimpactbridge_page3.png";
import hslhub_page2 from "../assets/hslhub_page2.png";
import hslhub_page3 from "../assets/hslhub_page3.png";
import hslhub_login from "../assets/hslhub_login.png";

export type NavItem = {
  label: string;
  to: string;
};

export type ProjectItem = {
  name: string;
  accent: string;
  slug?: string;
};

export type ProjectCategory = "Full Applications" | "Landing Pages" |  "Managed Projects";

export type Project = {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  status: string;
  shortDescription: string;
  overview: string;
  role: string;
  technologies: string[];
  tools: string[];
  liveUrl?: string;
  githubUrl?: string;
  coverImage: string;
  challenge: string;
  approach: string;
  implementation: string;
  outcome: string;
  gallery: string[];
};

export const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Community", to: "/community" },
  { label: "Experience", to: "/experience" },
];

export const projectCategories = [
  "All",
  "Full Applications",
  "Landing Pages",
  "Managed Projects"
] as const;
export type ProjectFilter = (typeof projectCategories)[number];

export const projects: Project[] = [
  {
    id: "e-commerce",
    slug: "e-commerce",
    title: "E-commerce",
    category: "Full Applications",
    year: "October 2026",
    status: "Completed v1",

    shortDescription:
      "A full-stack-style e-commerce platform prototype built to explore modern web application development, product discovery and online shopping experiences.",

    overview:
      "An e-commerce application developed from the ground up as a practical exploration of building a modern online shopping experience.",

    role: "Sole developer. Independently planned and built the project, selected the dependencies and implemented the application.",

    technologies: [
      "Next.js",
      "TypeScript",
      "Chakra UI",
      "Tailwind CSS",
      "DummyJSON API",
    ],

    tools: ["Vercel", "GitHub", "Google OAuth", "DummyJSON API"],

    liveUrl: "https://e-comm-psi-jet.vercel.app/",

    coverImage: ecomm_page1,

    challenge:
      "Having recently started learning Next.js, I wanted to move beyond isolated tutorials and build something substantial with it. E-commerce had always interested me, so I decided to use the project as an opportunity to explore what goes into creating a complete online shopping experience, from product discovery to the supporting application structure.",

    approach:
      "I approached the project with a lot of enthusiasm and, admittedly, very little upfront planning. I was eager to start building, so I jumped straight into implementation, making architectural and tooling decisions as the project evolved. That approach helped me move quickly, but it also introduced avoidable rework. As the application grew, I became more deliberate about defining scope, understanding dependencies and thinking through how different parts of the experience should fit together.",

    implementation:
      "I built the application with Next.js and TypeScript, using Chakra UI and Tailwind CSS for the interface. DummyJSON provides the product data, allowing me to explore product discovery and shopping workflows without building a dedicated product backend. I also explored Google OAuth and Next.js authentication capabilities as part of the application. The deployed version was put together in under three weeks, while development and refinement continued beyond the initial release.",

    outcome:
      "The project gave me practical experience with Next.js beyond the basics, particularly its application structure, routing and authentication ecosystem. Working through Google OAuth and integrating an external product API also helped me understand how different services fit into a larger application. Perhaps more importantly, the experience taught me that moving quickly is useful, but having a defined scope and a little planning can save considerably more time later.",

    gallery: [ecomm_filter, ecomm_page1, ecomm_page2],
  },

  {
    id: "game-hub",
    slug: "game-hub",
    title: "Game Hub",
    category: "Full Applications",
    year: "August 2026",
    status: "Completed",

    shortDescription:
      "A game discovery application that allows users to explore video games and browse information about titles and their platforms.",

    overview:
      "A game discovery platform for exploring titles, reading details and browsing by platform in a calm, readable interface.",

    role: "Sole developer, building the application as the practical capstone to a structured React learning journey.",

    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Chakra UI",
      "Axios",
      "RAWG API",
    ],

    tools: ["React Router", "Axios", "RAWG API", "Vite"],

    liveUrl: "https://my-game-hub-sable.vercel.app/",

    coverImage: gamehub_page1,

    challenge:
      "After working through a structured React course by Mosh Hamedani, I wanted to put the concepts into practice in a project that went beyond the smaller exercises. The goal was to build a game discovery experience where users could explore a catalogue of games, find titles that interested them and access useful information about each one.",

    approach:
      "I used the course's capstone project as a starting point, but made a conscious effort not to simply follow along. I implemented different parts independently, using the course material as a reference whenever I needed to revisit a concept. This gave me room to test my understanding, work through errors myself and connect individual React concepts to a functioning application.",

    implementation:
      "I built the frontend with React, TypeScript and Vite, using Chakra UI for the interface. Axios handles communication with the RAWG API, which supplies the game catalogue and associated information. The application brings together game discovery, platform information, navigation and individual game details in one interface. React Router supports navigation between the different views.",

    outcome:
      "Game Hub was an important milestone in moving from learning React concepts individually to understanding how they work together in a real application. I became more comfortable with component composition, managing application data, API integration, routing and TypeScript. Completing the project also gave me a practical reference point for approaching larger React applications independently.",

    gallery: [gamehub_page1],
  },

  {
    id: "credence",
    slug: "credence",
    title: "Credence",
    category: "Full Applications",
    year: "November 2026",
    status: "Ongoing",

    shortDescription:
      "Credence is a business credit-management platform designed to help businesses manage debtors, monitor outstanding obligations and improve their credit-management processes.",

    overview:
      "Credence is a business credit-management platform designed to help businesses manage debtors and monitor outstanding obligations more clearly.",

    role: "Frontend development, working with the wider team to translate product requirements and backend services into a functional user experience.",

    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Axios",
      "React Router",
    ],

    tools: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "JWT authentication",
      "Argon2 password hashing",
    ],

    liveUrl: "https://credence-front-end.vercel.app/",

    coverImage: credence_dashboard,

    challenge:
      "A lot of business runs on credit. A distributor hands over goods today and trusts that the money will come next month. The record of that trust is often whatever the seller can keep up with: a notebook, a spreadsheet or a long chat. When a payment runs late, following up becomes awkward and easy to put off. And when that customer asks for credit again, the decision often comes down to a feeling. Credence is being built to make those relationships and outstanding obligations easier to understand and manage.",

    approach:
      "Our approach has been deliberately incremental. Rather than trying to build the entire product at once, we've been breaking the work into manageable parts, clarifying requirements and connecting the frontend to the backend as the product takes shape. A significant part of my contribution has been understanding the existing backend architecture, working through API contracts and making frontend decisions that support the product's longer-term direction. Building Credence for the 2026 KoraBytes Build in Public Hackathon has also meant learning new things continuously while keeping implementation moving.",

    implementation:
      "I have been responsible for the frontend foundation, built with React, TypeScript and Vite. The application uses React Router for navigation, TanStack Query for server-state management and Axios for API communication. On the backend, the project uses FastAPI, SQLAlchemy and a PostgreSQL-compatible database setup, with JWT-based authentication and Argon2 password hashing. The frontend work currently includes authentication and business onboarding flows, while the wider dashboard and debtor-management experience continue to evolve alongside the backend.",

    outcome:
      "Credence has moved from product documents and interface designs into a working application foundation, with authentication and business registration flows implemented. Beyond the technical work, the project has given me a closer look at how product decisions, frontend architecture and backend contracts influence one another. Working in a fast-moving hackathon environment has also strengthened my ability to learn quickly, collaborate across roles and make progress while navigating uncertainty.",

    gallery: [credence_dashboard, credence_login, credence_onboard],
  },

  {
    id: "echo",
    slug: "echo",
    title: "Echo",
    category: "Full Applications",
    year: "July 2026",
    status: "Ongoing",

    shortDescription:
      "Echo is a civic-tech platform that gives university students a structured channel to raise issues, propose solutions and rally support.",

    overview:
      "Echo is a civic-tech platform created to help students raise issues and coordinate support around them in a more structured way.",

    role: "Primarily code refactoring and frontend integration.",

    technologies: ["Lorem ipsum", "Lorem ipsum"],

    tools: ["Lorem ipsum", "Lorem ipsum"],

    liveUrl: "https://www.echo-ng.com/",

    coverImage: echo_page1,

    challenge:
      "Student issues often begin in group chats, where important conversations quickly get buried and there is rarely a clear way to turn collective concern into institutional action. Echo addresses this gap by giving students a structured way to report problems, propose solutions and build support, while giving institutional leaders a clearer picture of what needs attention.",

    approach:
      "My contribution centred primarily on improving and refactoring the existing codebase rather than building the entire product from scratch. I worked within an established system, first understanding how its different parts connected before making changes. This required balancing the need to improve code quality with the importance of preserving existing behaviour and integrating smoothly with the wider application.",

    implementation:
      "The work involved reviewing existing frontend code, restructuring components and improving how different parts of the application fit together. I also worked on integrating the frontend with the wider system, paying attention to how existing functionality and data flows were connected. The public product now communicates a broader experience built around reporting issues (Pings), proposing solutions (Waves), supporting important issues (Surges) and tracking their progress.",

    outcome:
      "Echo gave me practical experience working within an existing product and codebase, which is quite different from starting a project from scratch. I developed a better appreciation for refactoring, integration and the importance of understanding established conventions before making changes. It also exposed me to a product with a clear social purpose: helping communities turn scattered conversations into structured feedback that institutions can act on.",

    gallery: [echo_login, echo_page1, echo_page2],
  },

  {
    id: "stackit",
    slug: "stackit",
    title: "Stackit",
    category: "Landing Pages",
    year: "May 2026",
    status: "completed",

    shortDescription:
      "A landing page for Stackit, a pastry and mobile food-catering business based in Abuja.",

    overview:
      "A landing page for a local catering and pastry business focused on event service, deliveries and curated food experiences.",

    role: "Frontend development, translating the business's offerings into a clear and engaging digital experience.",

    technologies: ["HTML, CSS and JS"],

    tools: ["none"],

    liveUrl: "https://stackit-ng-lac.vercel.app/",

    coverImage: stackit_page1,

    challenge:
      "Stackit needed a digital presence that could communicate more than a menu. As Abuja's mobile mini pancake cart, the business offers pancakes, pastries, small chops and other treats alongside delivery, catering and event services. The challenge was to bring these different offerings together in a way that communicated the personality of the brand while making it easy for potential customers to understand what was available and how to book.",

    approach:
      "I had recently learned HTML, CSS and JavaScript and wanted to put those skills to use on something connected to a real business. Knowing someone who ran a pastry business gave me the opportunity to turn that interest into a practical project. I approached it with the intention of building something that would genuinely represent the business, not just a page that looked good. That meant researching visual directions, thinking through the customer journey and considering how the website could communicate the range of services effectively.",

    implementation:
      "I developed the landing page using the HTML, CSS and JavaScript skills I had at the time. A significant part of the work went into translating the brand's personality into the interface, organising its offerings and presenting its catering, delivery and event services clearly. I also explored different UI approaches to achieve the intended result with a relatively limited technical toolkit. The finished experience brings together the business story, menu, services, customer feedback and contact pathways.",

    outcome:
      "Stackit gave me one of my first opportunities to apply frontend development to a real business context. It strengthened my understanding of HTML, CSS and JavaScript, but the bigger lesson was learning to think beyond the interface itself. I had to consider the business, its customers and the experience the website needed to support. That process helped shape my interest in product thinking and showed me how much research and context can influence a seemingly simple landing page.",

    gallery: [stackit_page2, stackit_page1, stackit_page3],
  },

  {
    id: "roots-impact-bridge",
    slug: "roots-impact-bridge",
    title: "Roots Impact Bridge",
    category: "Landing Pages",
    year: "August 2026",
    status: "completed",

    shortDescription:
      "Roots Impact Bridge is a trust platform connecting people who want to support community development with verified community projects.",

    overview:
      "A trust platform designed to connect supporters with verified community development projects and visible progress reporting.",

    role: "sole frontend developer, translating the organisation's goals into a cohesive website experience.",

    technologies: ["HTML, CSS and JS"],

    tools: ["LoveIcon templatesx"],

    liveUrl: "https://www.rootsimpactbridge.org/",

    coverImage: rootsimpactbridge_page1,

    challenge:
      "Nigerians in the diaspora send significant financial support back home, but much of it goes towards individual families rather than organised community development. People who want to support schools, clinics and shared facilities often have limited visibility into whether a project is genuine, how funds will be used or whether the promised work will be completed. Roots Impact Bridge is built around closing that trust gap and making community development more transparent.",

    approach:
      "The project involved several weeks of focused work, with demanding sprints and frequent rounds of refinement. One of the key considerations was understanding how the organisation wanted to communicate its mission and earn the confidence of its audience. I had to interpret the brief, understand the values behind the platform and translate them into a digital experience that felt credible and accessible. This meant being deliberate about the presentation of information and adapting quickly as the direction became clearer.",

    implementation:
      "I worked on translating the organisation's goals into a cohesive website experience, using the client-requested HTML, CSS and JavaScript stack. The implementation focused on presenting the platform's mission, explaining its approach to project verification and transparent funding, and making its community-development work easier to explore. The website also brings together information for donors, beneficiary communities and other stakeholders, with sections covering the organisation's research, projects and accountability model.",

    outcome:
      "Roots Impact Bridge strengthened my ability to work with a client brief, interpret a business and communicate its value through a digital product. Working within tight timelines taught me to move quickly without losing sight of the intended experience. I also became more comfortable turning broad or initially vague requirements into structured pages and making design decisions that support trust, clarity and usability. It was a valuable exercise in adapting my technical skills to the needs of a real organisation.",

    gallery: [
      rootsimpactbridge_page1,
      rootsimpactbridge_page2,
      rootsimpactbridge_page3,
    ],
  },

  {
    id: "hsl-hub",
    slug: "hsl-hub",
    title: "HSL Hub",
    category: "Managed Projects",
    year: "August 2026",
    status: "Completed v1",

    shortDescription:
      "A community platform designed to support builders within Hebron Startup Lab as they develop ideas, collaborate and turn entrepreneurial initiatives into tangible projects.",

    overview:
      "HSL Hub is a digital platform for the Hebron Startup Lab community, intended to give builders and teams a more structured environment for organising work, tracking progress and supporting startup development.",

    role: "Technical Project Manager.",

    technologies: ["NOTION", "Figma", "Google Workspace", "Telegram"],

    tools: ["NOTION", "Figma", "Google Workspace", "Telegram"],

    liveUrl: "https://hsl-hub-lime.vercel.app/",

    coverImage: hslhub_page2,

    challenge:
      "A startup community brings together people working across different functions, projects and stages of development. Without a shared system, important information can become scattered across conversations, task lists and documents. HSL Hub was an effort to give the Hebron Startup Lab community a more organised way to manage its work, create visibility around progress and help teams stay aligned as they build.",

    approach:
      "My role was centred on translating the needs of the community into a product and delivery plan the team could execute. This meant helping clarify what the platform needed to do, breaking broader goals into manageable requirements and coordinating work across different contributors. I approached the project from both a product and project-management perspective: keeping the intended user experience in view while helping the team maintain direction, priorities and momentum.",

    implementation:
      "The work involved coordinating the development of the first version, translating product requirements into actionable tasks and helping the team work through the different parts of the experience. I also focused on creating clearer structures for communication, task ownership and progress tracking. The first version was brought to completion as a working platform, providing a foundation that can be refined as the community's needs and workflows become clearer.",

    outcome:
      "HSL Hub helped me understand project delivery from a different perspective. Rather than concentrating only on writing code, I had to think about how to communicate a product idea to a team, define work clearly and keep people moving towards a shared outcome. It strengthened my interest in product and project management, particularly the role that good systems, clear ownership and communication play in helping teams execute.",

    gallery: [hslhub_page3, hslhub_page2, hslhub_login],
  },
];

const featuredProjectSlugs = new Set([
  "e-commerce",
  "game-hub",
  "credence",
  "roots-impact-bridge",
  "hsl-hub",
]);

export const featuredProjects: ProjectItem[] = projects
  .filter((project) => featuredProjectSlugs.has(project.slug))
  .map((project) => ({
    name: project.title,
    accent: "Selected project",
    slug: project.slug,
  }));

export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jefferson-ozordi/",
  },
  { label: "GitHub", href: "https://github.com/JeffOzordi/" },
  { label: "Instagram", href: "https://www.instagram.com/jeffersonozordi" },
];

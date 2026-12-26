import type { Profile } from "./profile";

export const profileEn: Profile = {
  name: "Javier Martínez Abril",
  principalRole: "Senior Full Stack Developer · Software Engineer",
  secondaryRole: "Tech Lead",
  tagline: "I build robust, maintainable web applications designed around people.",
  location: "Mataró, Barcelona",
  email: "xavier14martinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiermartinezabril14/",
  github: "https://github.com/xavi14martinez",
  yearsExperience: "6+",
  summary:
    "Full Stack Developer specialized in Node.js and TypeScript, with professional experience in backend and frontend development, particularly with Angular. Throughout my career, I have contributed to the evolution of SaaS platforms, architectural improvements, and third-party service integrations. I have also taken on technical coordination, planning, and team mentoring responsibilities while remaining actively involved in software development.",

  skillGroups: [
    {
      title: "Backend & APIs",
      skills: [
        "Node.js",
        "TypeScript",
        "LoopBack",
        "Express",
        "REST APIs",
        "API Integrations",
      ],
    },
    {
      title: "Frontend",
      skills: ["Angular", "Angular Material", "React", "RxJS", "HTML5", "CSS", "SCSS"],
    },
    {
      title: "Languages",
      skills: ["JavaScript", "TypeScript"],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "Elasticsearch", "MySQL"],
    },
    {
      title: "Architecture & Engineering",
      skills: [
        "Clean Architecture",
        "Hexagonal Architecture",
        "SOLID",
        "Design Patterns",
        "Nx",
      ],
    },
    {
      title: "Testing & Code Quality",
      skills: [
        "Jest",
        "Vitest",
        "SonarQube",
        "ESLint",
        "Postman",
        "Code Review",
        "Playwright",
      ],
    },
    {
      title: "DevOps & Tools",
      skills: ["AWS", "CI/CD", "Git", "Jira", "Confluence"],
    },
    {
      title: "Security",
      skills: ["Snyk"],
    },
    {
      title: "Methodologies",
      skills: ["Agile", "Scrum"],
    },
  ],
  experience: [
    {
      role: "Senior Full Stack Developer · Software Engineer · Tech Lead",
      company: "Wattwin · Barcelona",
      period: "June 2023 – December 2026",
      description:
        "Product development and technical coordination of a team of approximately four developers on an energy management and commercialization SaaS platform.",
      highlights: [
        "Technical coordination of approximately four developers, combining hands-on development with organizing and tracking the team's work.",
        "Task assignment and follow-up, estimation, prioritization, and participation in meetings with product and business teams.",
        "Code reviews, mentoring, and technical validation of deliverables to maintain the quality and consistency of implemented solutions.",
        "Active participation in the evolution of the product architecture and in the adoption and improvement of hexagonal architecture, contributing to system modularity and maintainability.",
        "Development of features primarily with Node.js and TypeScript, alongside frontend development with Angular.",
        "Work on a LoopBack 3 fork to address code quality issues and vulnerabilities identified through tools such as SonarQube and Snyk.",
        "Development and integration of external services: Microsoft Graph for customer email synchronization, Signaturit for electronic contract signatures, and PVGIS for photovoltaic energy production calculations.",
        "Introduction of backend unit tests using Jest.",
        "Contribution to the adoption of Nx in the monorepo and the optimization of CI/CD pipelines using Nx Affected, running tasks only for projects impacted by changes.",
      ],
      technologies: [
        "Node.js",
        "TypeScript",
        "Angular",
        "LoopBack 3",
        "MongoDB",
        "Elasticsearch",
        "REST APIs",
        "Hexagonal Architecture",
        "Nx",
        "CI/CD",
        "SonarQube",
        "Snyk",
        "Jest",
        "AWS",
        "Docker",
        "Git",
      ],
    },
    {
      role: "Full Stack Developer · Software Engineer",
      company: "Wattwin · Barcelona",
      period: "July 2021 – June 2023",
      description:
        "Development and maintenance of features for an energy management and commercialization SaaS platform.",
      highlights: [
        "Development and implementation of new features across both backend and frontend.",
        "Working with Node.js, TypeScript, and Angular within a continuously evolving web application.",
        "Contributing to architectural improvements, maintenance of existing code, and overall product quality.",
      ],
      technologies: ["Node.js", "TypeScript", "Angular", "MongoDB", "REST APIs", "Git"],
    },
    {
      role: "Software Development Intern",
      company: "Wattwin · Barcelona",
      period: "February 2021 – July 2021",
      description:
        "First professional experience as part of the Wattwin development team.",
      highlights: [
        "Joined the development team and contributed to initial product maintenance and development tasks.",
      ],
      technologies: [],
    },
    {
      role: "Junior Full Stack Developer",
      company: "Tellmebye · Mataró",
      period: "January 2017 – November 2017",
      description:
        "Professional experience as a Full Stack Developer, contributing to the development and maintenance of web applications.",
      highlights: [
        "Development of web applications using PHP and jQuery.",
        "Working with MySQL databases.",
        "Maintenance and evolution of existing applications.",
      ],
      technologies: ["PHP", "jQuery", "MySQL", "Git"],
      recommendation: true,
    },
    {
      role: "Website Administrator",
      company: "Maverick Braus · Mataró",
      period: "May 2016 – October 2016",
      description:
        "Administration and management of the product catalog for an online store specializing in work equipment, workwear, and footwear.",
      highlights: [
        "Management and updating of the product catalog.",
        "Monitoring and updating available stock.",
        "Adding new products and modifying existing ones.",
        "Managing product variants, including colors and images.",
        "Editing and updating product photographs and visual content.",
        "Organizing and maintaining the layout and presentation of products within the online store.",
      ],
      technologies: [
        "E-commerce",
        "Catalog Management",
        "Inventory Control",
        "Product Management",
        "Web Content",
        "Image Management",
      ],
    },
    {
      role: "IT Technician",
      company: "Fundació Privada GEM · Mataró",
      period: "January 2014 – March 2014",
      description:
        "Maintenance, technical support, and administration of the educational institution's IT resources.",
      highlights: [
        "Preventive and corrective maintenance of computer equipment, covering both hardware and software.",
        "Installation, configuration, and updating of software.",
        "Replacement and upgrading of computer components.",
        "Diagnosis and resolution of technical issues.",
        "IT assistance and support for teaching staff.",
        "Monitoring and inventory management of the institution's IT equipment.",
      ],
      technologies: [
        "Technical Support",
        "Hardware",
        "Software",
        "Equipment Maintenance",
        "Troubleshooting",
        "IT Inventory",
      ],
    },
  ],

  education: [
    {
      title: "Master's Degree in Cybersecurity and Privacy",
      institution: "Universitat Oberta de Catalunya (UOC)",
      logo: "/images/logo-uoc.jpeg",
      init: "Sep 2021",
      end: "In progress",
    },
    {
      title: "Bachelor's Degree in Computer Engineering",
      institution: "Universitat Autònoma de Barcelona (UAB)",
      logo: "/images/logo-uab.png",
      init: "Sep 2017",
      end: "Jul 2021",
    },
    {
      title: "Higher Vocational Diploma in Web Application Development",
      institution: "Institut Thos i Codina",
      logo: "/images/logo-thos.png",
      init: "Sep 2015",
      end: "Jul 2017",
    },
    {
      title: "Intermediate Vocational Diploma in Microcomputer Systems and Networks",
      institution: "Institut Thos i Codina",
      logo: "/images/logo-thos.png",
      init: "Sep 2012",
      end: "Jul 2014",
    },
  ],
  projects: [
    {
      name: "Where We Meet",
      description:
        "A web and mobile application that helps groups find a fair geographical meeting point and discover nearby places. Users can add participants' locations, calculate a balanced meeting point, and view it alongside nearby establishments on an interactive map. It includes location search, participant management, category filters, and options for sharing places. Built with React, TypeScript, Vite, and MapLibre GL JS, it uses Photon for address search and OpenStreetMap data through the Overpass API. The web application is deployed on Cloudflare Workers and is prepared for iOS and Android through Capacitor.",
      tags: [
        "React",
        "TypeScript",
        "Vite",
        "MapLibre GL JS",
        "Photon",
        "OpenStreetMap",
        "Overpass API",
        "Cloudflare Workers",
        "Capacitor",
        "Vitest",
        "Oxlint",
      ],
      demoUrl: "https://wherewemeet.javiermartinez.workers.dev/",
      status: "Personal Project",
    },
    {
      name: "Doomy",
      description:
        "Frontend marketplace built with Angular that simulates a complete shopping experience. Features a product catalogue with search, filters and sorting, product detail pages, a persistent shopping cart, simulated checkout, order management, user profile and preferences. Integrates DummyJSON to retrieve products and uses localStorage to preserve demo experience data. Also includes PDF invoice generation, modular architecture, lazy-loaded routes, unit and E2E tests, accessibility analysis, and deployment on Cloudflare Workers.",
      tags: [
        "Angular 22",
        "TypeScript 6",
        "Signals",
        "httpResource",
        "DummyJSON",
        "Vitest",
        "Playwright",
        "Accessibility",
        "ESLint",
        "Cloudflare Workers",
        "SonarQube",
        "Snyk",
      ],
      demoUrl: "https://doomy.javiermartinez.workers.dev/",
      url: "https://github.com/xavi14martinez/Doomy",
      status: "Personal Project",
    },
    {
      name: "SpecFirst",
      description:
        "Design and development of a requirements-first methodology for AI coding agents, inspired by Agent Skills conventions. It structures an agent's workflow from project investigation and requirements validation through planning with plan.md, explicit approval, phased implementation, and evidence-based verification. Includes a reusable Skill, documentation, evaluation scenarios, and a sample project.",
      tags: [
        "AI Agents",
        "Agent Skills",
        "Cursor",
        "Requirements Engineering",
        "Markdown",
        "Node.js",
        "TypeScript",
        "Testing",
      ],
      demoUrl: undefined,
      url: "https://github.com/xavi14martinez/specfirst",
      status: "Personal Project",
    },
    {
      name: "SSO Authentication System",
      description:
        "Design and implementation of a Single Sign-On system as an academic project for the UOC Master's Degree in Cybersecurity and Privacy. Integrates Keycloak through OpenID Connect using the Authorization Code flow with PKCE. Includes state and nonce validation, server-side session management, JWT verification, and role-based access control.",
      tags: [
        "Node.js",
        "Express",
        "JavaScript",
        "Keycloak",
        "OpenID Connect",
        "PKCE",
        "Docker",
        "OAuth 2.0",
      ],
      demoUrl: undefined,
      url: "https://github.com/xavi14martinez/SSO",
      status: "Academic Project",
    },
    {
      name: "Web Portfolio",
      description:
        "Design and development of an interactive professional portfolio with a conversational AI assistant. Built with React and TypeScript, featuring a serverless backend powered by Cloudflare Workers and integration with the Groq API to provide contextual answers about my professional background and projects. Includes multilingual support, responsive design, request validation, usage control, and automated tests.",
      tags: [
        "React",
        "TypeScript",
        "JavaScript",
        "Vite",
        "CSS",
        "Cloudflare Workers",
        "Groq API",
        "REST API",
        "Vitest",
        "ESLint",
        "SonarQube",
        "Snyk",
      ],
      demoUrl: "https://cv.javiermartinez.workers.dev/",
      url: "https://github.com/xavi14martinez/cv_web",
      status: "Personal Project",
    },
  ],
  leadership: [
    {
      title: "Architecture and Technical Decisions",
      description:
        "Active participation in architecture decisions, the evolution of software solutions, and technical approach selection, balancing maintainability with business needs.",
      icon: "architecture",
    },
    {
      title: "Code Quality and Reviews",
      description:
        "Code reviews, technical validation of implementations, and development best practices to improve software quality, consistency, and maintainability.",
      icon: "code-review",
    },
    {
      title: "Coordination and Planning",
      description:
        "Technical coordination of a team of approximately four developers, including task assignment and follow-up, estimation, and work prioritization.",
      icon: "coordination",
    },
    {
      title: "Mentoring and Team Development",
      description:
        "Supporting other developers through technical guidance, problem-solving, and knowledge sharing, encouraging learning and collaboration.",
      icon: "mentoring",
    },
  ],
};

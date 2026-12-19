import type { Profile } from "./profile";

export const profileEn: Profile = {
  name: "Javier Martínez Abril",
  principalRole: "Full Stack Developer · Software Engineer",
  secondaryRole: "Tech Lead",
  tagline: "I build robust, scalable web applications designed around people.",
  location: "Mataró, Barcelona",
  email: "xavier14martinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiermartinezabril14/",
  github: "https://github.com/xavi14martinez",
  yearsExperience: "6+",
  summary:
    "Web application developer specialized in Node.js and TypeScript, with experience in frontend, backend, and technical team coordination. I care about building maintainable solutions, improving software quality, and taking part in technical decisions.",
  skillGroups: [
    {
      title: "Backend & APIs",
      skills: ["Node.js", "LoopBack", "Express", "REST APIs", "API Integrations"],
    },
    {
      title: "Frontend",
      skills: ["Angular", "Angular Material", "React", "RxJS", "HTML5", "CSS", "SCSS"],
    },
    {
      title: "Languages",
      skills: ["TypeScript", "JavaScript"],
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
      skills: ["Jest", "Vitest", "SonarQube", "ESLint", "Postman", "Code Review"],
    },
    {
      title: "DevOps & Tools",
      skills: ["AWS", "CI/CD", "Git"],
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
        "Technical lead for the team on the energy management and commercialization platform.",
      highlights: [
        "Active participation in the evolution of the architecture and the product's technical decisions.",
        "Contributed to the adoption and evolution of hexagonal architecture, helping improve the system's modularity and maintainability.",
        "Building features with a focus on backend and systems design, with attention to robustness and security.",
        "Integration with external services such as Microsoft Graph for customer email synchronization, Signaturit for electronic contract signatures, and PVGIS for photovoltaic energy production calculations.",
        "Mentoring the team, reviewing code, and establishing practices aligned with business goals.",
        "Contributed to the adoption of Nx in the monorepo to optimize CI/CD pipelines using Nx Affected, running tasks only for projects impacted by changes and avoiding unnecessary executions and builds.",
      ],
      technologies: [
        "Node.js",
        "TypeScript",
        "Angular",
        "LoopBack 3",
        "MongoDB",
        "Elasticsearch",
        "REST APIs",
        "Hexagonal architecture",
        "Git",
        "Nx",
        "CI/CD",
        "SonarQube",
        "Snyk",
        "Jest",
        "AWS",
        "Docker",
      ],
    },
    {
      role: "Full Stack Developer · Software Engineer",
      company: "Wattwin · Barcelona",
      period: "July 2021 – June 2023",
      description:
        "Platform development, taking part in the evolution of the architecture and in code quality.",
      highlights: [
        "Developing and shipping new platform features using agile methods.",
        "Taking part in the evolution of the architecture and the continuous improvement of code quality.",
      ],
      technologies: ["Node.js", "TypeScript", "Angular", "MongoDB", "REST APIs", "Git"],
    },
    {
      role: "Software development intern",
      company: "Wattwin · Barcelona",
      period: "February 2021 – July 2021",
      description: "First stretch on the Wattwin development team.",
      highlights: [
        "Joining the development team and making the first contributions to the product.",
      ],
      technologies: [],
    },
    {
      role: "Junior Full Stack Developer",
      company: "Tellmebye · Mataró",
      period: "January 2017 – November 2017",
      description:
        "Professional experience as a full-stack developer, taking part in the development and maintenance of web applications.",
      highlights: [
        "Building web applications with PHP and jQuery.",
        "Working with MySQL databases.",
        "Maintenance of existing architectures and applications.",
      ],
      technologies: ["PHP", "JQuery", "MySQL", "Git"],
      recommendation: true,
    },
    {
      role: "Website administrator",
      company: "Maverick Braus · Mataró",
      period: "May 2016 – October 2016",
      description:
        "Administration and management of the product catalog for an online store specializing in work equipment, workwear, and footwear.",
      highlights: [
        "Management and updating of the product catalog.",
        "Monitoring and updating of available stock.",
        "Adding new products and modifying existing ones.",
        "Management of product variants, including colors and images.",
        "Editing and updating of product photographs and visual content.",
        "Organization and maintenance of the layout and presentation of products within the online store.",
      ],
      technologies: [
        "E-commerce",
        "Catalog management",
        "Inventory control",
        "Product management",
        "Web content",
        "Image management",
      ],
    },
    {
      role: "IT technician",
      company: "Fundació Privada GEM · Mataró",
      period: "January 2014 – March 2014",
      description:
        "Maintenance, technical support, and administration of the educational institution's IT resources.",
      highlights: [
        "Preventive and corrective maintenance of computer equipment, covering both hardware and software.",
        "Installation, configuration, and updating of software.",
        "Replacement and upgrading of computer equipment components.",
        "Diagnosis and resolution of technical issues.",
        "IT assistance and support for teaching staff, providing guidance and help with the use of computer equipment and tools.",
        "Monitoring and inventory management of the institution's computer hardware and equipment.",
      ],
      technologies: [
        "Technical support",
        "Hardware",
        "Software",
        "Equipment maintenance",
        "Troubleshooting",
        "IT inventory",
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
      name: "SpecFirst",
      description:
        "Design and development of a requirements-first methodology for AI coding agents, inspired by Anthropic Agent Skills. It structures an agent's workflow from project investigation and requirements validation through planning with plan.md, explicit approval, phased implementation, and evidence-based verification. Includes a reusable Skill, documentation, evaluation scenarios, and a sample project.",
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
      url: "https://github.com/xavi14martinez/specfirst",
      status: "Personal project",
    },
    {
      name: "SSO authentication system",
      description:
        "Design and implementation of a Single Sign-On system as a project for the Cybersecurity and Privacy master's degree at the UOC. Keycloak integration via OpenID Connect, with centralized authentication, server-side session management, and role-based access control.",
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
      url: "https://github.com/xavi14martinez/SSO",
      status: "Academic project",
    },
    {
      name: "Web portfolio",
      description:
        "Design and development of an interactive professional portfolio combining a modern web application with a conversational AI assistant. Built with React and TypeScript, it features a serverless backend powered by Cloudflare Workers and integration with the Groq API to provide contextual answers about my professional experience, education, and projects. Includes multilingual support, responsive design, and a modular architecture with request validation, usage control, and automated testing.",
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
      ],
      url: "https://github.com/xavi14martinez/cv_web",
      status: "Personal project",
    },
  ],
  leadership: [
    {
      title: "Architecture and technical decisions",
      description:
        "Active participation in architecture decisions, technology choices, and the evolution of software solutions, balancing maintainability, scalability, and business needs.",
      icon: "architecture",
    },
    {
      title: "Code quality and reviews",
      description:
        "Code review, implementation oversight, and development best practices to keep the software consistent, maintainable, and high quality.",
      icon: "code-review",
    },
    {
      title: "Coordination and planning",
      description:
        "Organizing tasks, estimates, and priorities, and coordinating the team technically so work stays on track and goals are met.",
      icon: "coordination",
    },
    {
      title: "Mentoring and team development",
      description:
        "Supporting other developers with technical guidance, problem solving, and knowledge sharing, encouraging learning and collaboration.",
      icon: "mentoring",
    },
  ],
};

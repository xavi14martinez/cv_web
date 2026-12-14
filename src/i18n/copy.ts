import type { Locale } from "./locale";

export type Copy = {
  documentTitle: string;
  documentDescription: string;
  nav: {
    label: string;
    language: string;
    links: { label: string; href: string }[];
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    available: string;
    greeting: string;
    talk: string;
    downloadCv: string;
    discover: string;
    years: string;
    photoAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    extra: string;
    strengths: { title: string; text: string }[];
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    recommendation: string;
  };
  leadership: {
    eyebrow: string;
    title: string;
    description: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
  };
  education: {
    eyebrow: string;
    title: string;
    description: string;
    logoAlt: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    view: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
  };
  footer: {
    madeWith: string;
    backToTop: string;
  };
};

export const messages: Record<Locale, Copy> = {
  es: {
    documentTitle: "Javier Martínez Abril | Desarrollador Full Stack",
    documentDescription:
      "Portfolio profesional de desarrollador Full Stack especializado en Node.js, TypeScript y Angular.",
    nav: {
      label: "Navegación principal",
      language: "Idioma",
      links: [
        { label: "Sobre mí", href: "#sobre-mi" },
        { label: "Experiencia", href: "#experiencia" },
        { label: "Liderazgo técnico", href: "#liderazgo-tecnico" },
        { label: "Tecnologías", href: "#tecnologias" },
        { label: "Formación", href: "#formacion" },
        { label: "Proyectos", href: "#proyectos" },
      ],
      contact: "Contactar",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
    },
    hero: {
      available: "DISPONIBLE PARA NUEVOS PROYECTOS",
      greeting: "Hola, soy",
      talk: "Hablemos",
      downloadCv: "Descargar CV",
      discover: "DESCUBRIR MÁS",
      years: "AÑOS DE EXPERIENCIA",
      photoAlt: "Fotografía profesional de",
    },
    about: {
      eyebrow: "01 / SOBRE MÍ",
      title: "Tecnología con propósito",
      description:
        "Una visión global del producto, desde la arquitectura hasta la experiencia de usuario.",
      extra:
        "Disfruto afrontando retos técnicos, aprendiendo nuevas herramientas y transformando necesidades complejas en soluciones claras y útiles.",
      strengths: [
        {
          title: "Desarrollo Full Stack",
          text: "Experiencia trabajando tanto en frontend como en backend.",
        },
        {
          title: "Visión técnica",
          text: "Interés por la arquitectura, la mantenibilidad y la calidad del software.",
        },
        {
          title: "Coordinación",
          text: "Colaboración y coordinación técnica para avanzar como equipo.",
        },
      ],
    },
    experience: {
      eyebrow: "02 / EXPERIENCIA",
      title: "Experiencia profesional",
      description: "Mi recorrido construyendo y evolucionando aplicaciones web.",
      recommendation: "Ver carta de recomendación",
    },
    leadership: {
      eyebrow: "03 / LIDERAZGO",
      title: "Liderazgo técnico",
      description:
        "Combino el desarrollo de software con la toma de decisiones técnicas, la coordinación de equipos y la mejora continua.",
    },
    skills: {
      eyebrow: "04 / TECNOLOGÍAS",
      title: "Mi caja de herramientas",
      description:
        "Tecnologías y herramientas con las que trabajo o he trabajado en proyectos profesionales.",
    },
    education: {
      eyebrow: "05 / FORMACIÓN",
      title: "Aprendizaje continuo",
      description: "Formación académica y especialización técnica.",
      logoAlt: "Logo de",
    },
    projects: {
      eyebrow: "06 / PROYECTOS",
      title: "Trabajo en construcción",
      description:
        "Una selección de proyectos, experimentos y soluciones técnicas. Esta sección está preparada para incorporar tus trabajos reales.",
      view: "Ver proyecto",
    },
    contact: {
      eyebrow: "07 / CONTACTO",
      title: "¿Hablamos de tu próximo proyecto?",
      description:
        "Estoy abierto a nuevas oportunidades profesionales y a conocer proyectos interesantes.",
      placeholder:
        "Recuerda sustituir este correo por tu dirección real en src/data/profile.ts.",
    },
    footer: {
      madeWith: "Hecho con React y TypeScript.",
      backToTop: "Volver arriba",
    },
  },
  en: {
    documentTitle: "Javier Martínez Abril | Full Stack Developer",
    documentDescription:
      "Professional portfolio of a Full Stack developer specialized in Node.js, TypeScript, and Angular.",
    nav: {
      label: "Main navigation",
      language: "Language",
      links: [
        { label: "About", href: "#sobre-mi" },
        { label: "Experience", href: "#experiencia" },
        { label: "Technical leadership", href: "#liderazgo-tecnico" },
        { label: "Technologies", href: "#tecnologias" },
        { label: "Education", href: "#formacion" },
        { label: "Projects", href: "#proyectos" },
      ],
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      available: "AVAILABLE FOR NEW PROJECTS",
      greeting: "Hi, I'm",
      talk: "Let's talk",
      downloadCv: "Download CV",
      discover: "DISCOVER MORE",
      years: "YEARS OF EXPERIENCE",
      photoAlt: "Professional photo of",
    },
    about: {
      eyebrow: "01 / ABOUT",
      title: "Technology with purpose",
      description: "A full view of the product, from architecture to user experience.",
      extra:
        "I enjoy taking on technical challenges, learning new tools, and turning complex needs into clear, useful solutions.",
      strengths: [
        {
          title: "Full-stack development",
          text: "Experience working on both frontend and backend.",
        },
        {
          title: "Technical vision",
          text: "Interested in architecture, maintainability, and software quality.",
        },
        {
          title: "Coordination",
          text: "Technical collaboration and coordination to move forward as a team.",
        },
      ],
    },
    experience: {
      eyebrow: "02 / EXPERIENCE",
      title: "Professional experience",
      description: "My path building and evolving web applications.",
      recommendation: "View recommendation letter",
    },
    leadership: {
      eyebrow: "03 / LEADERSHIP",
      title: "Technical leadership",
      description:
        "I combine software development with technical decision-making, team coordination, and continuous improvement.",
    },
    skills: {
      eyebrow: "04 / TECHNOLOGIES",
      title: "My toolbox",
      description:
        "Technologies and tools I work with, or have worked with, on professional projects.",
    },
    education: {
      eyebrow: "05 / EDUCATION",
      title: "Continuous learning",
      description: "Academic background and technical specialization.",
      logoAlt: "Logo of",
    },
    projects: {
      eyebrow: "06 / PROJECTS",
      title: "Work in progress",
      description:
        "A selection of projects, experiments, and technical solutions. This section is ready for real work to be added.",
      view: "View project",
    },
    contact: {
      eyebrow: "07 / CONTACT",
      title: "Shall we talk about your next project?",
      description:
        "I'm open to new professional opportunities and to hearing about interesting projects.",
      placeholder:
        "Remember to replace this email with your real address in src/data/profile.ts.",
    },
    footer: {
      madeWith: "Built with React and TypeScript.",
      backToTop: "Back to top",
    },
  },
};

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
    workMode: string;
    profileRole: string;
    experienceLabel: string;
    leadershipLabel: string;
    technologiesLabel: string;
    profileIndex: string;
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
    demo: string;
    previous: string;
    next: string;
    npm: string;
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
  aiAssistant: {
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    placeholderAria: string;
    send: string;
    typing: string;
    error: string;
    emptyResponse: string;
    serviceUnavailable: string;
    quotaExhausted: string;
    rateLimited: string;
    serviceError: string;
    close: string;
    open: string;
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
      available: "ABIERTO A UN NUEVO EQUIPO",
      greeting: "Hola, soy",
      talk: "Hablemos",
      downloadCv: "Descargar CV",
      discover: "DESCUBRIR MÁS",
      years: "AÑOS DE EXPERIENCIA",
      photoAlt: "Fotografía profesional de",
      workMode: "Barcelona, presencial o híbrido · Remoto",
      profileRole: "SENIOR FULL STACK · TECH LEAD",
      experienceLabel: "EXPERIENCIA",
      leadershipLabel: "Liderazgo técnico con implicación directa en el desarrollo",
      technologiesLabel: "Tecnologías principales",
      profileIndex: "01 / PERFIL",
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
      title: "Proyectos",
      description: "Trabajo propio, del problema a una solución que se puede enseñar.",
      view: "Ver proyecto",
      demo: "Ver demostración",
      previous: "Proyectos anteriores",
      next: "Proyectos siguientes",
      npm: "Ver en npm",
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
    aiAssistant: {
      title: "Asistente Virtual de Javier",
      subtitle: "Tu asistente virtual",
      welcome:
        "¡Hola! 👋 Soy el asistente virtual de Javier. Puedo ayudarte a conocer la experiencia profesional, las tecnologías y los proyectos de Javier. ¿Qué te gustaría saber?",
      placeholder: "Escribe tu pregunta...",
      placeholderAria: "Escribe tu pregunta",
      send: "Enviar",
      typing: "Escribiendo...",
      error: "No he podido responder. Inténtalo de nuevo.",
      emptyResponse: "ERROR INTERNO. Inténtalo de nuevo más tarde.",
      serviceUnavailable: "ERROR INTERNO. Inténtalo de nuevo más tarde.",
      quotaExhausted:
        "El asistente se ha quedado sin tokens disponibles. Inténtalo más tarde.",
      rateLimited:
        "Estás haciendo preguntas demasiado seguidas. Espera unos segundos antes de volver a intentarlo.",
      serviceError: "ERROR INTERNO. Inténtalo de nuevo más tarde.",
      close: "Cerrar",
      open: "Abrir",
    },
  },

  ca: {
    documentTitle: "Javier Martínez Abril | Desenvolupador Full Stack",
    documentDescription:
      "Portafolis professional d'un desenvolupador Full Stack especialitzat en Node.js, TypeScript i Angular.",
    nav: {
      label: "Navegació principal",
      language: "Idioma",
      links: [
        { label: "Sobre mi", href: "#sobre-mi" },
        { label: "Experiència", href: "#experiencia" },
        { label: "Lideratge tècnic", href: "#liderazgo-tecnico" },
        { label: "Tecnologies", href: "#tecnologias" },
        { label: "Formació", href: "#formacion" },
        { label: "Projectes", href: "#proyectos" },
      ],
      contact: "Contactar",
      openMenu: "Obrir menú",
      closeMenu: "Tancar menú",
    },
    hero: {
      available: "OBERT A UN NOU EQUIP",
      greeting: "Hola, soc",
      talk: "Parlem",
      downloadCv: "Descarregar CV",
      discover: "DESCOBRIR MÉS",
      years: "ANYS D'EXPERIÈNCIA",
      photoAlt: "Fotografia professional d'en",
      workMode: "Barcelona, presencial o híbrid · Remot",
      profileRole: "SENIOR FULL STACK · TECH LEAD",
      experienceLabel: "EXPERIÈNCIA",
      leadershipLabel: "Lideratge tècnic amb implicació directa en el desenvolupament",
      technologiesLabel: "Tecnologies principals",
      profileIndex: "01 / PERFIL",
    },
    about: {
      eyebrow: "01 / SOBRE MI",
      title: "Tecnologia amb propòsit",
      description:
        "Una visió global del producte, de l'arquitectura a l'experiència d'usuari.",
      extra:
        "M'agrada afrontar reptes tècnics, aprendre eines noves i transformar necessitats complexes en solucions clares i útils.",
      strengths: [
        {
          title: "Desenvolupament Full Stack",
          text: "Experiència treballant tant en frontend com en backend.",
        },
        {
          title: "Visió tècnica",
          text: "Interès per l'arquitectura, la mantenibilitat i la qualitat del programari.",
        },
        {
          title: "Coordinació",
          text: "Col·laboració i coordinació tècnica per avançar com a equip.",
        },
      ],
    },
    experience: {
      eyebrow: "02 / EXPERIÈNCIA",
      title: "Experiència professional",
      description: "El meu recorregut construint i fent evolucionar aplicacions web.",
      recommendation: "Veure la carta de recomanació",
    },
    leadership: {
      eyebrow: "03 / LIDERATGE",
      title: "Lideratge tècnic",
      description:
        "Combino el desenvolupament de programari amb la presa de decisions tècniques, la coordinació d'equips i la millora contínua.",
    },
    skills: {
      eyebrow: "04 / TECNOLOGIES",
      title: "La meva caixa d'eines",
      description:
        "Tecnologies i eines amb què treballo o he treballat en projectes professionals.",
    },
    education: {
      eyebrow: "05 / FORMACIÓ",
      title: "Aprenentatge continu",
      description: "Formació acadèmica i especialització tècnica.",
      logoAlt: "Logotip de",
    },
    projects: {
      eyebrow: "06 / PROJECTES",
      title: "Projectes",
      description: "Feina pròpia, del problema a una solució que es pot ensenyar.",
      view: "Veure el projecte",
      demo: "Veure la demostració",
      previous: "Projectes anteriors",
      next: "Projectes següents",
      npm: "Veure en npm",
    },
    contact: {
      eyebrow: "07 / CONTACTE",
      title: "Parlem del teu proper projecte?",
      description:
        "Estic obert a noves oportunitats professionals i a conèixer projectes interessants.",
      placeholder:
        "Recorda substituir aquest correu per la teva adreça real a src/data/profile.ts.",
    },
    footer: {
      madeWith: "Fet amb React i TypeScript.",
      backToTop: "Tornar a dalt",
    },
    aiAssistant: {
      title: "Assistent Virtual de Javier",
      subtitle: "El teu assistent virtual",
      welcome:
        "Hola! 👋 Soc l'assistent virtual de Javier. Puc ajudar-te a conèixer l'experiència professional, les tecnologies i els projectes d'en Javier. Què t'agradaria saber?",
      placeholder: "Escriu la teva pregunta...",
      placeholderAria: "Escriu la teva pregunta",
      send: "Enviar",
      typing: "Escrivint...",
      error: "No he pogut respondre. Torna-ho a provar.",
      emptyResponse: "ERROR INTERN. Torna-ho a provar més tard.",
      serviceUnavailable: "ERROR INTERN. Torna-ho a provar més tard.",
      quotaExhausted:
        "L'assistent s'ha quedat sense tokens disponibles. Torna-ho a provar més tard.",
      rateLimited:
        "Estàs fent preguntes massa seguides. Espera uns segons abans de tornar-ho a provar.",
      serviceError: "ERROR INTERN. Torna-ho a provar més tard.",
      close: "Tancar",
      open: "Obrir",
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
      available: "OPEN TO A NEW TEAM",
      greeting: "Hi, I'm",
      talk: "Let's talk",
      downloadCv: "Download CV",
      discover: "DISCOVER MORE",
      years: "YEARS OF EXPERIENCE",
      photoAlt: "Professional photo of",
      workMode: "Barcelona, on-site or hybrid · Remote",
      profileRole: "SENIOR FULL STACK · TECH LEAD",
      experienceLabel: "EXPERIENCE",
      leadershipLabel: "Hands-on technical leadership",
      technologiesLabel: "Core technologies",
      profileIndex: "01 / PROFILE",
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
      title: "Projects",
      description: "Work of my own, from a problem to a solution worth showing.",
      view: "View project",
      demo: "View demo",
      previous: "Previous projects",
      next: "Next projects",
      npm: "View on npm",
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
    aiAssistant: {
      title: "Javier AI Assistant",
      subtitle: "Your virtual assistant",
      welcome:
        "Hi! 👋 I'm Javier AI Assistant. I can help you learn about Javier's professional experience, technologies, and projects. What would you like to know?",
      placeholder: "Type your question...",
      placeholderAria: "Type your question",
      send: "Send",
      typing: "Typing...",
      error: "I couldn't generate a response. Please try again.",
      emptyResponse: "INTERNAL ERROR. Please try again later.",
      serviceUnavailable: "INTERNAL ERROR. Please try again later.",
      quotaExhausted:
        "The assistant has run out of available tokens. Please try again later.",
      rateLimited:
        "You're sending questions too quickly. Wait a few seconds before trying again.",
      serviceError: "INTERNAL ERROR. Please try again later.",
      close: "Close",
      open: "Open",
    },
  },
};

import type { Locale } from "../i18n/locale";
import { profileCa } from "./profile.ca";
import { profileEn } from "./profile.en";

export const profileEs = {
  name: "Javier Martínez Abril",
  principalRole: "Full Stack Developer · Software Engineer",
  secondaryRole: "Tech Lead",
  tagline: "Construyo aplicaciones web robustas, escalables y orientadas a las personas.",
  location: "Mataró, Barcelona",
  email: "xavier14martinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiermartinezabril14/",
  github: "https://github.com/xavi14martinez",
  yearsExperience: "6+",
  summary:
    "Desarrollador de aplicaciones web especializado en Node.js y TypeScript, con experiencia en frontend, backend y coordinación técnica de equipos. Me interesa crear soluciones mantenibles, mejorar la calidad del software y participar en decisiones técnicas.",
  skillGroups: [
    {
      title: "Backend y APIs",
      skills: ["Node.js", "LoopBack", "Express", "REST APIs", "API Integrations"],
    },
    {
      title: "Frontend",
      skills: ["Angular", "Angular Material", "React", "RxJS", "HTML5", "CSS", "SCSS"],
    },
    {
      title: "Lenguajes",
      skills: ["TypeScript", "JavaScript"],
    },
    {
      title: "Bases de datos",
      skills: ["MongoDB", "Elasticsearch", "MySQL"],
    },
    {
      title: "Arquitectura e ingeniería",
      skills: [
        "Clean Architecture",
        "Arquitectura Hexagonal",
        "SOLID",
        "Design Patterns",
        "Nx",
      ],
    },
    {
      title: "Testing y calidad de código",
      skills: ["Jest", "Vitest", "SonarQube", "ESLint", "Postman", "Code Review"],
    },
    {
      title: "DevOps y herramientas",
      skills: ["AWS", "CI/CD", "Git"],
    },
    {
      title: "Seguridad",
      skills: ["Snyk"],
    },
    {
      title: "Metodologías",
      skills: ["Agile", "Scrum"],
    },
  ],
  experience: [
    {
      role: "Senior Full Stack Developer · Software Engineer · Tech Lead",
      company: "Wattwin · Barcelona",
      period: "Junio 2023 – Diciembre 2026",
      description:
        "Referente técnico del equipo en la plataforma de gestión y comercialización de energía.",
      highlights: [
        "Participación activa en la evolución de la arquitectura y en las decisiones técnicas del producto.",
        "Participación en la adopción y evolución de la arquitectura hexagonal, contribuyendo a mejorar la modularidad y mantenibilidad del sistema.",
        "Desarrollo de funcionalidades con foco en el backend y el diseño de sistemas, cuidando su robustez y seguridad.",
        "Integración de servicios externos como Microsoft Graph para la sincronización de correos de clientes, Signaturit para la firma electrónica de contratos y PVGIS para los cálculos de producción fotovoltaica.",
        "Mentoría del equipo, revisión de código y buenas prácticas alineadas con los objetivos de negocio.",
        "Participación en la incorporación de Nx al monorepo para optimizar las pipelines CI/CD mediante Nx Affected, ejecutando tareas únicamente en los proyectos afectados por los cambios y evitando ejecuciones y compilaciones innecesarias.",
      ],
      technologies: [
        "Node.js",
        "TypeScript",
        "Angular",
        "LoopBack 3",
        "MongoDB",
        "Elasticsearch",
        "REST APIs",
        "Arquitectura hexagonal",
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
      period: "Julio 2021 – Junio 2023",
      description:
        "Desarrollo de la plataforma, con participación en la evolución de la arquitectura y en la calidad del código.",
      highlights: [
        "Desarrollo e implementación de nuevas funcionalidades con metodologías ágiles.",
        "Participación en la evolución de la arquitectura y en la mejora continua de la calidad del código.",
      ],
      technologies: ["Node.js", "TypeScript", "Angular", "MongoDB", "REST APIs", "Git"],
    },
    {
      role: "Becario en desarrollo de software",
      company: "Wattwin · Barcelona",
      period: "Febrero 2021 – Julio 2021",
      description: "Primera etapa en el equipo de desarrollo de Wattwin.",
      highlights: [
        "Incorporación al equipo de desarrollo y primeras aportaciones al producto.",
      ],
      technologies: [],
    },
    {
      role: "Full Stack Developer Junior",
      company: "Tellmebye · Mataró",
      period: "Enero 2017 – Noviembre 2017",
      description:
        "Experiencia profesional como desarrollador Full Stack, participando en el desarrollo y mantenimiento de aplicaciones web.",
      highlights: [
        "Desarrollo de aplicaciones web utilizando PHP y JQuery.",
        "Trabajo con bases de datos MySQL.",
        "Mantenimiento de arquitecturas y aplicaciones existentes.",
      ],
      technologies: ["PHP", "JQuery", "MySQL", "Git"],
      recommendation: true,
    },
    {
      role: "Administrador de sitio web",
      company: "Maverick Braus · Mataró",
      period: "Mayo 2016 – Octubre 2016",
      description:
        "Administración y gestión del catálogo de una tienda online especializada en material laboral, ropa y calzado de trabajo.",
      highlights: [
        "Gestión y actualización del catálogo de productos.",
        "Control y actualización del stock disponible.",
        "Alta de nuevos productos y modificación de productos existentes.",
        "Gestión de variantes de producto, incluyendo colores e imágenes.",
        "Edición y actualización de fotografías y contenido visual de los productos.",
        "Organización y mantenimiento de la distribución y presentación de los productos dentro de la tienda online.",
      ],
      technologies: [
        "E-commerce",
        "Gestión de catálogos",
        "Control de stock",
        "Gestión de productos",
        "Contenido web",
        "Gestión de imágenes",
      ],
    },
    {
      role: "Técnico informático",
      company: "Fundació Privada GEM · Mataró",
      period: "Enero 2014 – Marzo 2014",
      description:
        "Tareas de mantenimiento, soporte técnico y administración de los recursos informáticos del centro educativo.",
      highlights: [
        "Mantenimiento preventivo y correctivo de equipos informáticos, tanto a nivel de hardware como de software.",
        "Instalación, configuración y actualización de software.",
        "Sustitución y actualización de componentes de equipos informáticos.",
        "Diagnóstico y resolución de incidencias técnicas.",
        "Asistencia y soporte informático al personal docente, proporcionando orientación y ayuda en el uso de los equipos y herramientas informáticas.",
        "Control e inventariado del material y equipamiento informático del centro.",
      ],
      technologies: [
        "Soporte técnico",
        "Hardware",
        "Software",
        "Mantenimiento de equipos",
        "Resolución de incidencias",
        "Inventario informático",
      ],
    },
  ],
  education: [
    {
      title: "Máster Universitario en Ciberseguridad y Privacidad",
      institution: "Universitat Oberta de Catalunya (UOC)",
      logo: "/images/logo-uoc.jpeg",
      init: "Sept. de 2021",
      end: "En curso",
    },
    {
      title: "Grado en Ingeniería Informática",
      institution: "Universitat Autònoma de Barcelona (UAB)",
      logo: "/images/logo-uab.png",
      init: "Sept. de 2017 ",
      end: "Jul. de 2021",
    },
    {
      title: "Ciclo Formativo de Grado Superior en Desarrollo de Aplicaciones Web",
      institution: "Institut Thos i Codina",
      logo: "/images/logo-thos.png",
      init: "Sept. de 2015",
      end: "Jul. de 2017",
    },
    {
      title: "Ciclo Formativo de Grado Medio en Sistemas Microinformáticos y Redes",
      institution: "Institut Thos i Codina",
      logo: "/images/logo-thos.png",
      init: "Sept. de 2012",
      end: "Jul. de 2014",
    },
  ],

  projects: [
    {
      name: "SpecFirst",
      description:
        "Diseño y desarrollo de una metodología requirements-first para agentes de programación con inteligencia artificial, inspirada en Anthropic Agent Skills. Estructura el trabajo del agente desde la investigación del proyecto y la validación de requisitos hasta la planificación mediante plan.md, la aprobación explícita, la implementación por fases y la verificación con pruebas y evidencias. Incluye una Skill reutilizable, documentación, escenarios de evaluación y un proyecto de ejemplo.",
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
      status: "Proyecto personal",
    },
    {
      name: "Sistema de autenticación SSO",
      description:
        "Diseño e implementación de un sistema de Single Sign-On como proyecto del máster de Ciberseguridad y Privacidad de la UOC. Integración de Keycloak mediante OpenID Connect, con autenticación centralizada, gestión de sesiones en servidor y control de acceso basado en roles.",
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
      status: "Proyecto académico",
    },
    {
      name: "Portfolio Web",
      description:
        "Diseño y desarrollo de un portfolio profesional interactivo que combina una aplicación web moderna con un asistente de inteligencia artificial conversacional. Desarrollado con React y TypeScript, incorpora un backend serverless mediante Cloudflare Workers e integración con la API de Groq para ofrecer respuestas contextualizadas sobre mi experiencia, formación y proyectos. Incluye soporte multilingüe, diseño responsive y una arquitectura modular con validación de peticiones, control de uso y tests automatizados.",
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
      status: "Proyecto personal",
    },
  ],
  leadership: [
    {
      title: "Arquitectura y decisiones técnicas",
      description:
        "Participación activa en decisiones de arquitectura, selección de tecnologías y evolución de soluciones de software, buscando un equilibrio entre mantenibilidad, escalabilidad y necesidades del negocio.",
      icon: "architecture",
    },
    {
      title: "Calidad de código y revisiones",
      description:
        "Revisión de código, supervisión de implementaciones y aplicación de buenas prácticas de desarrollo para garantizar la calidad, consistencia y mantenibilidad del software.",
      icon: "code-review",
    },
    {
      title: "Coordinación y planificación",
      description:
        "Organización de tareas, estimaciones, priorización del trabajo y coordinación técnica del equipo para facilitar el seguimiento y cumplimiento de los objetivos.",
      icon: "coordination",
    },
    {
      title: "Mentoría y desarrollo de equipo",
      description:
        "Acompañamiento a otros desarrolladores mediante orientación técnica, resolución de problemas y transferencia de conocimientos, fomentando el aprendizaje y la colaboración.",
      icon: "mentoring",
    },
  ],
};

export type Profile = typeof profileEs;

export const profiles: Record<Locale, Profile> = {
  es: profileEs,
  ca: profileCa,
  en: profileEn,
};

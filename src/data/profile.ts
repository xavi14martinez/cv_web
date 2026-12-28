import type { Locale } from "../i18n/locale";
import { profileCa } from "./profile.ca";
import { profileEn } from "./profile.en";

export const profileEs = {
  name: "Javier Martínez Abril",
  principalRole: "Senior Full Stack Developer · Software Engineer",
  secondaryRole: "Tech Lead",
  tagline:
    "Construyo aplicaciones web robustas, mantenibles y orientadas a las personas.",
  location: "Mataró, Barcelona",
  email: "xavier14martinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiermartinezabril14/",
  github: "https://github.com/xavi14martinez",
  yearsExperience: "6+",
  summary:
    "Desarrollador Full Stack especializado en Node.js y TypeScript, con experiencia profesional en backend y frontend, especialmente con Angular. Durante mi trayectoria he participado en la evolución de plataformas SaaS, mejoras de arquitectura e integraciones con servicios externos. También he asumido responsabilidades de coordinación técnica, planificación y acompañamiento de equipos de desarrollo, manteniendo siempre una participación activa en la programación.",

  skillGroups: [
    {
      title: "Backend y APIs",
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
      title: "Lenguajes",
      skills: ["JavaScript", "TypeScript"],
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
      title: "DevOps y herramientas",
      skills: ["AWS", "CI/CD", "Git", "Jira", "Confluence"],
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
        "Desarrollo de producto y coordinación técnica de un equipo de aproximadamente cuatro desarrolladores en una plataforma SaaS de gestión y comercialización de energía.",
      highlights: [
        "Coordinación técnica de aproximadamente cuatro desarrolladores, combinando la participación directa en el desarrollo con la organización y el seguimiento del trabajo del equipo.",
        "Asignación y seguimiento de tareas, estimaciones, priorización y participación en reuniones con los equipos de producto y negocio.",
        "Revisión de código, mentoría y validación técnica de entregas para mantener la calidad y coherencia de las soluciones implementadas.",
        "Participación activa en la evolución de la arquitectura del producto y en la adopción y mejora de la arquitectura hexagonal, contribuyendo a la modularidad y mantenibilidad del sistema.",
        "Desarrollo de funcionalidades principalmente con Node.js y TypeScript, así como trabajo en frontend con Angular.",
        "Trabajo sobre un fork de LoopBack 3 para abordar problemas de calidad y vulnerabilidades identificados mediante herramientas como SonarQube y Snyk.",
        "Desarrollo e integración de servicios externos: Microsoft Graph para la sincronización de correos de clientes, Signaturit para la firma electrónica de contratos y PVGIS para cálculos de producción fotovoltaica.",
        "Introducción de pruebas unitarias en el backend utilizando Jest.",
        "Participación en la incorporación de Nx al monorepo y en la optimización de las pipelines CI/CD mediante Nx Affected, ejecutando tareas únicamente en los proyectos afectados por los cambios.",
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
        "Desarrollo y mantenimiento de funcionalidades para la plataforma SaaS de gestión y comercialización de energía.",
      highlights: [
        "Desarrollo e implementación de nuevas funcionalidades tanto en backend como en frontend.",
        "Trabajo con Node.js, TypeScript y Angular dentro de una aplicación web en evolución continua.",
        "Participación en la mejora de la arquitectura, el mantenimiento del código existente y la calidad del producto.",
      ],
      technologies: ["Node.js", "TypeScript", "Angular", "MongoDB", "REST APIs", "Git"],
    },
    {
      role: "Becario en desarrollo de software",
      company: "Wattwin · Barcelona",
      period: "Febrero 2021 – Julio 2021",
      description: "Primera etapa profesional en el equipo de desarrollo de Wattwin.",
      highlights: [
        "Incorporación al equipo de desarrollo y colaboración en las primeras tareas de mantenimiento y evolución del producto.",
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
        "Desarrollo de aplicaciones web utilizando PHP y jQuery.",
        "Trabajo con bases de datos MySQL.",
        "Mantenimiento y evolución de aplicaciones existentes.",
      ],
      technologies: ["PHP", "jQuery", "MySQL", "Git"],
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
        "Asistencia y soporte informático al personal docente.",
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
      init: "Sept. de 2017",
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
      name: "FrontForgeKit",
      description:
        "Herramienta CLI modular desarrollada con Node.js y TypeScript para crear proyectos frontend y ampliar proyectos existentes. Permite generar proyectos con React y Vite o Angular CLI, detectar automáticamente frameworks y gestores de paquetes, inicializar proyectos y diagnosticar su configuración. Incluye 13 módulos opcionales para incorporar testing, E2E, accesibilidad, calidad de código, seguridad, CI/CD, Cloudflare, Capacitor, Docker, formateo, rendimiento y Git Hooks. Publicada en npm.",
      tags: [
        "Node.js",
        "TypeScript",
        "CLI",
        "React",
        "Angular",
        "Vite",
        "Vitest",
        "Playwright",
        "SonarQube",
        "Snyk",
        "Cloudflare",
        "Capacitor",
        "Docker",
        "pnpm",
        "npm",
      ],
      demoUrl: undefined,
      url: "https://github.com/xavi14martinez/FrontForgeKit",
      status: "Proyecto personal",
      npmUrl: "https://www.npmjs.com/package/frontforgekit",
    },
    {
      name: "Where We Meet",
      description:
        "Aplicación web y móvil para ayudar a grupos a encontrar un punto de encuentro geográficamente justo y descubrir lugares cercanos. Permite añadir las ubicaciones de los participantes, calcular un punto de encuentro equilibrado y visualizarlo junto con los establecimientos próximos en un mapa interactivo. Incluye búsqueda de ubicaciones, gestión de participantes, filtros por categoría y opciones para compartir lugares. Desarrollada con React, TypeScript, Vite y MapLibre GL JS, utiliza Photon para la búsqueda de direcciones y datos de OpenStreetMap mediante Overpass API. El despliegue web utiliza Cloudflare Workers y la aplicación está preparada para iOS y Android mediante Capacitor.",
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
      status: "Proyecto personal",
      npmUrl: undefined,
    },
    {
      name: "Doomy",
      description:
        "Marketplace frontend desarrollado con Angular que simula una experiencia de compra completa. Incluye catálogo de productos con búsqueda, filtros y ordenación, fichas de producto, carrito persistente, checkout simulado, gestión de pedidos, perfil de usuario y preferencias. Integra DummyJSON para obtener los productos y utiliza localStorage para conservar los datos de la experiencia de demostración. Incorpora generación de facturas PDF, arquitectura modular, rutas lazy-loaded, pruebas unitarias y E2E, análisis de accesibilidad y despliegue en Cloudflare Workers.",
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
      status: "Proyecto personal",
      npmUrl: undefined,
    },
    {
      name: "SpecFirst",
      description:
        "Diseño y desarrollo de una metodología requirements-first para agentes de programación con inteligencia artificial, inspirada en las convenciones de Agent Skills. Estructura el trabajo del agente desde la investigación del proyecto y la validación de requisitos hasta la planificación mediante plan.md, la aprobación explícita, la implementación por fases y la verificación con pruebas y evidencias. Incluye una Skill reutilizable, documentación, escenarios de evaluación y un proyecto de ejemplo.",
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
      status: "Proyecto personal",
      npmUrl: undefined,
    },
    {
      name: "Sistema de autenticación SSO",
      description:
        "Diseño e implementación de un sistema de Single Sign-On como proyecto académico del máster de Ciberseguridad y Privacidad de la UOC. Integra Keycloak mediante OpenID Connect y el flujo Authorization Code con PKCE. Incluye validación de state y nonce, gestión de sesiones en servidor, verificación de tokens JWT y control de acceso basado en roles.",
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
      status: "Proyecto académico",
      npmUrl: undefined,
    },
    {
      name: "Portfolio Web",
      description:
        "Diseño y desarrollo de un portfolio profesional interactivo con un asistente de IA conversacional. Aplicación desarrollada con React y TypeScript, con backend serverless mediante Cloudflare Workers e integración con la API de Groq para ofrecer respuestas contextualizadas sobre mi trayectoria y proyectos. Incluye soporte multilingüe, diseño responsive, validación de peticiones, control de uso y tests automatizados.",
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
      status: "Proyecto personal",
      npmUrl: undefined,
    },
  ],
  leadership: [
    {
      title: "Arquitectura y decisiones técnicas",
      description:
        "Participación activa en decisiones de arquitectura, evolución de soluciones de software y selección de enfoques técnicos, buscando un equilibrio entre mantenibilidad y necesidades del negocio.",
      icon: "architecture",
    },
    {
      title: "Calidad de código y revisiones",
      description:
        "Revisión de código, validación técnica de implementaciones y aplicación de buenas prácticas para mejorar la calidad, consistencia y mantenibilidad del software.",
      icon: "code-review",
    },
    {
      title: "Coordinación y planificación",
      description:
        "Coordinación técnica de un equipo de aproximadamente cuatro desarrolladores, incluyendo asignación y seguimiento de tareas, estimaciones y priorización del trabajo.",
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

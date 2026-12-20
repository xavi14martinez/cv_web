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
      skills: ["Jest", "Vitest", "SonarQube", "ESLint", "Postman", "Code Review"],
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
      name: "Product List",
      description:
        "Aplicación web de catálogo de productos desarrollada con Angular. Incluye búsqueda, filtros por categoría, ordenación por precio, título, valoración y stock, paginación y páginas de detalle con galería de imágenes. Utiliza Signals y httpResource para la gestión reactiva de datos, con rutas lazy-loaded, pruebas unitarias y E2E, análisis de accesibilidad y despliegue en Cloudflare Workers.",
      tags: [
        "Angular 22",
        "TypeScript 6",
        "Signals",
        "httpResource",
        "Playwright",
        "Vitest",
        "ESLint",
        "Cloudflare Workers",
        "SonarQube",
        "Snyk",
      ],
      demoUrl: "https://product-list-angular.javiermartinez.workers.dev/",
      url: "https://github.com/xavi14martinez/Product-List-Angular",
      status: "Proyecto personal",
      engineeringTitle: "Ingeniería",
      engineering: [
        "Arquitectura por funcionalidades con componentes standalone y responsabilidades separadas.",
        "Gestión reactiva del estado con Signals, computed signals y httpResource.",
        "Rutas lazy-loaded y componentes reutilizables para catálogo, filtros, tarjetas y paginación.",
        "Consumo de la API de productos con búsqueda, filtros, ordenación y navegación entre páginas.",
      ],
      qualityTitle: "Calidad y validación",
      quality: [
        "Pruebas unitarias con Vitest y pruebas end-to-end con Playwright.",
        "Comprobaciones de accesibilidad automatizadas con axe-core.",
        "Análisis estático y convenciones de código mediante ESLint y Prettier.",
      ],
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
      engineeringTitle: "Flujo de trabajo",
      engineering: [
        "Metodología requirements-first para investigar el proyecto y concretar requisitos antes de implementar.",
        "Planificación explícita mediante plan.md, con aprobación antes de ejecutar cambios.",
        "Implementación incremental por fases, manteniendo trazabilidad entre requisitos, tareas y resultados.",
        "Skill reutilizable para aplicar el proceso en distintos agentes y proyectos.",
      ],
      qualityTitle: "Validación del proceso",
      quality: [
        "Escenarios de evaluación para comprobar que el agente respeta las fases y los puntos de aprobación.",
        "Verificación basada en pruebas y evidencias, evitando dar por finalizado trabajo sin comprobarlo.",
        "Documentación y proyecto de ejemplo para facilitar la adopción y reproducibilidad.",
      ],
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
      engineeringTitle: "Ingeniería",
      engineering: [
        "Integración de Keycloak como proveedor de identidad mediante OpenID Connect.",
        "Flujo Authorization Code con PKCE para proteger el proceso de autenticación.",
        "Gestión de sesión en servidor y separación entre la sesión de la aplicación y los tokens del proveedor.",
        "Control de acceso basado en roles para proteger los recursos de la aplicación.",
      ],
      qualityTitle: "Seguridad",
      quality: [
        "Validación de state y nonce para mitigar ataques de falsificación y repetición durante la autenticación.",
        "Verificación de firma y claims de los JWT antes de confiar en su contenido.",
        "Configuración reproducible del entorno mediante Docker.",
      ],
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
      engineeringTitle: "Ingeniería",
      engineering: [
        "Frontend modular desarrollado con React, TypeScript y Vite.",
        "Backend serverless desplegado en Cloudflare Workers e integración con la API de Groq.",
        "Asistente de IA con contexto profesional estructurado y respuestas adaptadas al idioma.",
        "Separación entre interfaz, servicios de cliente y lógica del backend.",
      ],
      qualityTitle: "Calidad y seguridad",
      quality: [
        "Pruebas automatizadas con Vitest y validación estática con ESLint.",
        "Análisis de calidad y dependencias mediante SonarQube y Snyk.",
        "Validación de entradas y control de uso para proteger el endpoint del asistente.",
      ],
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

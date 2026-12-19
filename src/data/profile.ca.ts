import type { Profile } from "./profile";

export const profileCa: Profile = {
  name: "Javier Martínez Abril",
  principalRole: "Full Stack Developer · Software Engineer",
  secondaryRole: "Tech Lead",
  tagline:
    "Construeixo aplicacions web robustes, escalables i orientades a les persones.",
  location: "Mataró, Barcelona",
  email: "xavier14martinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiermartinezabril14/",
  github: "https://github.com/xavi14martinez",
  yearsExperience: "6+",
  summary:
    "Desenvolupador d'aplicacions web especialitzat en Node.js i TypeScript, amb experiència en frontend, backend i coordinació tècnica d'equips. M'interessa crear solucions mantenibles, millorar la qualitat del programari i participar en decisions tècniques.",
  skillGroups: [
    {
      title: "Backend i APIs",
      skills: ["Node.js", "LoopBack", "Express", "REST APIs", "API Integrations"],
    },
    {
      title: "Frontend",
      skills: ["Angular", "Angular Material", "React", "RxJS", "HTML5", "CSS", "SCSS"],
    },
    {
      title: "Llenguatges",
      skills: ["TypeScript", "JavaScript"],
    },
    {
      title: "Bases de dades",
      skills: ["MongoDB", "Elasticsearch", "MySQL"],
    },
    {
      title: "Arquitectura i enginyeria",
      skills: [
        "Clean Architecture",
        "Arquitectura Hexagonal",
        "SOLID",
        "Design Patterns",
        "Nx",
      ],
    },
    {
      title: "Testing i qualitat de codi",
      skills: ["Jest", "Vitest", "SonarQube", "ESLint", "Postman", "Code Review"],
    },
    {
      title: "DevOps i eines",
      skills: ["AWS", "CI/CD", "Git"],
    },
    {
      title: "Seguretat",
      skills: ["Snyk"],
    },
    {
      title: "Metodologies",
      skills: ["Agile", "Scrum"],
    },
  ],
  experience: [
    {
      role: "Senior Full Stack Developer · Software Engineer · Tech Lead",
      company: "Wattwin · Barcelona",
      period: "Juny 2023 – Desembre 2026",
      description:
        "Referent tècnic de l'equip a la plataforma de gestió i comercialització d'energia.",
      highlights: [
        "Participació activa en l'evolució de l'arquitectura i en les decisions tècniques del producte.",
        "Participació en l'adopció i evolució de l'arquitectura hexagonal, contribuint a millorar la modularitat i mantenibilitat del sistema.",
        "Desenvolupament de funcionalitats amb focus al backend i al disseny de sistemes, tenint cura de la robustesa i la seguretat.",
        "Integració de serveis externs com Microsoft Graph per a la sincronització de correus dels clients, Signaturit per a la signatura electrònica de contractes i PVGIS per als càlculs de producció fotovoltaica.",
        "Mentoria de l'equip, revisió de codi i bones pràctiques alineades amb els objectius de negoci.",
        "Participació en la incorporació de Nx al monorepo per optimitzar les pipelines CI/CD mitjançant Nx Affected, executant tasques únicament als projectes afectats pels canvis i evitant execucions i compilacions innecessàries.",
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
      period: "Juliol 2021 – Juny 2023",
      description:
        "Desenvolupament de la plataforma, amb participació en l'evolució de l'arquitectura i en la qualitat del codi.",
      highlights: [
        "Desenvolupament i implementació de noves funcionalitats amb metodologies àgils.",
        "Participació en l'evolució de l'arquitectura i en la millora contínua de la qualitat del codi.",
      ],
      technologies: ["Node.js", "TypeScript", "Angular", "MongoDB", "REST APIs", "Git"],
    },
    {
      role: "Becari en desenvolupament de programari",
      company: "Wattwin · Barcelona",
      period: "Febrer 2021 – Juliol 2021",
      description: "Primera etapa a l'equip de desenvolupament de Wattwin.",
      highlights: [
        "Incorporació a l'equip de desenvolupament i primeres aportacions al producte.",
      ],
      technologies: [],
    },
    {
      role: "Full Stack Developer Junior",
      company: "Tellmebye · Mataró",
      period: "Gener 2017 – Novembre 2017",
      description:
        "Experiència professional com a desenvolupador Full Stack, participant en el desenvolupament i el manteniment d'aplicacions web.",
      highlights: [
        "Desenvolupament d'aplicacions web amb PHP i jQuery.",
        "Treball amb bases de dades MySQL.",
        "Manteniment d'arquitectures i aplicacions existents.",
      ],
      technologies: ["PHP", "JQuery", "MySQL", "Git"],
      recommendation: true,
    },
    {
      role: "Administrador de lloc web",
      company: "Maverick Braus · Mataró",
      period: "Maig 2016 – Octubre 2016",
      description:
        "Administració i gestió del catàleg d'una botiga en línia especialitzada en material laboral, roba i calçat de treball.",
      highlights: [
        "Gestió i actualització del catàleg de productes.",
        "Control i actualització de l'estoc disponible.",
        "Alta de productes nous i modificació dels existents.",
        "Gestió de variants de producte, incloent-hi colors i imatges.",
        "Edició i actualització de fotografies i contingut visual dels productes.",
        "Organització i manteniment de la distribució i la presentació dels productes dins la botiga en línia.",
      ],
      technologies: [
        "Comerç electrònic",
        "Gestió de catàlegs",
        "Control d'estoc",
        "Gestió de productes",
        "Contingut web",
        "Gestió d'imatges",
      ],
    },
    {
      role: "Tècnic informàtic",
      company: "Fundació Privada GEM · Mataró",
      period: "Gener 2014 – Març 2014",
      description:
        "Tasques de manteniment, suport tècnic i administració dels recursos informàtics del centre educatiu.",
      highlights: [
        "Manteniment preventiu i correctiu d'equips informàtics, tant de maquinari com de programari.",
        "Instal·lació, configuració i actualització de programari.",
        "Substitució i actualització de components d'equips informàtics.",
        "Diagnosi i resolució d'incidències tècniques.",
        "Assistència i suport informàtic al personal docent, amb orientació i ajuda en l'ús dels equips i les eines informàtiques.",
        "Control i inventari del material i l'equipament informàtic del centre.",
      ],
      technologies: [
        "Suport tècnic",
        "Maquinari",
        "Programari",
        "Manteniment d'equips",
        "Resolució d'incidències",
        "Inventari informàtic",
      ],
    },
  ],
  education: [
    {
      title: "Màster universitari en Ciberseguretat i Privacitat",
      institution: "Universitat Oberta de Catalunya (UOC)",
      logo: "/images/logo-uoc.jpeg",
      init: "Set. de 2021",
      end: "En curs",
    },
    {
      title: "Grau en Enginyeria Informàtica",
      institution: "Universitat Autònoma de Barcelona (UAB)",
      logo: "/images/logo-uab.png",
      init: "Set. de 2017",
      end: "Jul. de 2021",
    },
    {
      title: "Cicle formatiu de grau superior en Desenvolupament d'Aplicacions Web",
      institution: "Institut Thos i Codina",
      logo: "/images/logo-thos.png",
      init: "Set. de 2015",
      end: "Jul. de 2017",
    },
    {
      title: "Cicle formatiu de grau mitjà en Sistemes Microinformàtics i Xarxes",
      institution: "Institut Thos i Codina",
      logo: "/images/logo-thos.png",
      init: "Set. de 2012",
      end: "Jul. de 2014",
    },
  ],
  projects: [
    {
      name: "SpecFirst",
      description:
        "Disseny i desenvolupament d'una metodologia requirements-first per a agents de programació amb intel·ligència artificial, inspirada en Anthropic Agent Skills. Estructura el treball de l'agent des de la investigació del projecte i la validació de requisits fins a la planificació mitjançant plan.md, l'aprovació explícita, la implementació per fases i la verificació amb proves i evidències. Inclou una Skill reutilitzable, documentació, escenaris d'avaluació i un projecte d'exemple.",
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
      status: "Projecte personal",
    },
    {
      name: "Sistema d'autenticació SSO",
      description:
        "Disseny i implementació d'un sistema de Single Sign-On com a projecte del màster de Ciberseguretat i Privacitat de la UOC. Integració de Keycloak mitjançant OpenID Connect, amb autenticació centralitzada, gestió de sessions al servidor i control d'accés basat en rols.",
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
      status: "Projecte acadèmic",
    },
    {
      name: "Portfoli web",
      description:
        "Disseny i desenvolupament d'un portafolis professional interactiu que combina una aplicació web moderna amb un assistent d'intel·ligència artificial conversacional. Desenvolupat amb React i TypeScript, incorpora un backend serverless mitjançant Cloudflare Workers i integració amb l'API de Groq per oferir respostes contextualitzades sobre la meva experiència, formació i projectes. Inclou suport multilingüe, disseny responsiu i una arquitectura modular amb validació de peticions, control d'ús i proves automatitzades.",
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
      status: "Projecte personal",
    },
  ],
  leadership: [
    {
      title: "Arquitectura i decisions tècniques",
      description:
        "Participació activa en decisions d'arquitectura, selecció de tecnologies i evolució de solucions de programari, buscant un equilibri entre mantenibilitat, escalabilitat i necessitats del negoci.",
      icon: "architecture",
    },
    {
      title: "Qualitat de codi i revisions",
      description:
        "Revisió de codi, supervisió d'implementacions i aplicació de bones pràctiques de desenvolupament per garantir la qualitat, la consistència i la mantenibilitat del programari.",
      icon: "code-review",
    },
    {
      title: "Coordinació i planificació",
      description:
        "Organització de tasques, estimacions, priorització de la feina i coordinació tècnica de l'equip per facilitar el seguiment i el compliment dels objectius.",
      icon: "coordination",
    },
    {
      title: "Mentoria i desenvolupament d'equip",
      description:
        "Acompanyament d'altres desenvolupadors mitjançant orientació tècnica, resolució de problemes i transferència de coneixements, fomentant l'aprenentatge i la col·laboració.",
      icon: "mentoring",
    },
  ],
};

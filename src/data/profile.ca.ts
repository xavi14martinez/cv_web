import type { Profile } from "./profile";

export const profileCa: Profile = {
  name: "Javier Martínez Abril",
  principalRole: "Senior Full Stack Developer · Software Engineer",
  secondaryRole: "Tech Lead",
  tagline:
    "Construeixo aplicacions web robustes, mantenibles i orientades a les persones.",
  location: "Mataró, Barcelona",
  email: "xavier14martinez@gmail.com",
  linkedin: "https://www.linkedin.com/in/javiermartinezabril14/",
  github: "https://github.com/xavi14martinez",
  yearsExperience: "6+",
  summary:
    "Desenvolupador Full Stack especialitzat en Node.js i TypeScript, amb experiència professional en backend i frontend, especialment amb Angular. Al llarg de la meva trajectòria he participat en l'evolució de plataformes SaaS, millores d'arquitectura i integracions amb serveis externs. També he assumit responsabilitats de coordinació tècnica, planificació i acompanyament d'equips de desenvolupament, mantenint sempre una participació activa en la programació.",

  skillGroups: [
    {
      title: "Backend i APIs",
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
      title: "Llenguatges",
      skills: ["JavaScript", "TypeScript"],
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
      skills: ["AWS", "CI/CD", "Git", "Jira", "Confluence"],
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
        "Desenvolupament de producte i coordinació tècnica d'un equip d'aproximadament quatre desenvolupadors en una plataforma SaaS de gestió i comercialització d'energia.",
      highlights: [
        "Coordinació tècnica d'aproximadament quatre desenvolupadors, combinant la participació directa en el desenvolupament amb l'organització i el seguiment de la feina de l'equip.",
        "Assignació i seguiment de tasques, estimacions, priorització i participació en reunions amb els equips de producte i negoci.",
        "Revisió de codi, mentoria i validació tècnica de lliuraments per mantenir la qualitat i la coherència de les solucions implementades.",
        "Participació activa en l'evolució de l'arquitectura del producte i en l'adopció i millora de l'arquitectura hexagonal, contribuint a la modularitat i la mantenibilitat del sistema.",
        "Desenvolupament de funcionalitats principalment amb Node.js i TypeScript, així com treball en frontend amb Angular.",
        "Treball sobre un fork de LoopBack 3 per abordar problemes de qualitat i vulnerabilitats identificats mitjançant eines com SonarQube i Snyk.",
        "Desenvolupament i integració de serveis externs: Microsoft Graph per a la sincronització de correus dels clients, Signaturit per a la signatura electrònica de contractes i PVGIS per als càlculs de producció fotovoltaica.",
        "Introducció de proves unitàries al backend utilitzant Jest.",
        "Participació en la incorporació de Nx al monorepo i en l'optimització de les pipelines CI/CD mitjançant Nx Affected, executant tasques únicament als projectes afectats pels canvis.",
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
      period: "Juliol 2021 – Juny 2023",
      description:
        "Desenvolupament i manteniment de funcionalitats per a la plataforma SaaS de gestió i comercialització d'energia.",
      highlights: [
        "Desenvolupament i implementació de noves funcionalitats tant al backend com al frontend.",
        "Treball amb Node.js, TypeScript i Angular dins d'una aplicació web en evolució contínua.",
        "Participació en la millora de l'arquitectura, el manteniment del codi existent i la qualitat del producte.",
      ],
      technologies: ["Node.js", "TypeScript", "Angular", "MongoDB", "REST APIs", "Git"],
    },
    {
      role: "Becari en desenvolupament de programari",
      company: "Wattwin · Barcelona",
      period: "Febrer 2021 – Juliol 2021",
      description: "Primera etapa professional a l'equip de desenvolupament de Wattwin.",
      highlights: [
        "Incorporació a l'equip de desenvolupament i col·laboració en les primeres tasques de manteniment i evolució del producte.",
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
        "Manteniment i evolució d'aplicacions existents.",
      ],
      technologies: ["PHP", "jQuery", "MySQL", "Git"],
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
        "Assistència i suport informàtic al personal docent.",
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
      name: "Product List",
      description:
        "Aplicació web de catàleg de productes desenvolupada amb Angular. Inclou cerca, filtres per categoria, ordenació per preu, títol, valoració i estoc, paginació i pàgines de detall amb galeria d'imatges. Utilitza Signals i httpResource per a la gestió reactiva de dades, amb rutes lazy-loaded, proves unitàries i E2E, anàlisi d'accessibilitat i desplegament a Cloudflare Workers.",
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
      status: "Projecte personal",
      engineeringTitle: "Enginyeria",
      engineering: [
        "Arquitectura per funcionalitats amb components standalone i responsabilitats separades.",
        "Gestió reactiva de l'estat amb Signals, computed signals i httpResource.",
        "Rutes lazy-loaded i components reutilitzables per al catàleg, els filtres, les targetes i la paginació.",
        "Consum de l'API de productes amb cerca, filtres, ordenació i navegació entre pàgines.",
      ],
      qualityTitle: "Qualitat i validació",
      quality: [
        "Proves unitàries amb Vitest i proves end-to-end amb Playwright.",
        "Comprovacions d'accessibilitat automatitzades amb axe-core.",
        "Anàlisi estàtica i convencions de codi mitjançant ESLint i Prettier.",
      ],
    },
    {
      name: "SpecFirst",
      description:
        "Disseny i desenvolupament d'una metodologia requirements-first per a agents de programació amb intel·ligència artificial, inspirada en les convencions d'Agent Skills. Estructura el treball de l'agent des de la investigació del projecte i la validació de requisits fins a la planificació mitjançant plan.md, l'aprovació explícita, la implementació per fases i la verificació amb proves i evidències. Inclou una Skill reutilitzable, documentació, escenaris d'avaluació i un projecte d'exemple.",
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
      status: "Projecte personal",
      engineeringTitle: "Flux de treball",
      engineering: [
        "Metodologia requirements-first per investigar el projecte i concretar els requisits abans d'implementar.",
        "Planificació explícita mitjançant plan.md, amb aprovació abans d'executar canvis.",
        "Implementació incremental per fases, mantenint la traçabilitat entre requisits, tasques i resultats.",
        "Skill reutilitzable per aplicar el procés en diferents agents i projectes.",
      ],
      qualityTitle: "Validació del procés",
      quality: [
        "Escenaris d'avaluació per comprovar que l'agent respecta les fases i els punts d'aprovació.",
        "Verificació basada en proves i evidències, sense donar per acabada una feina que no s'hagi comprovat.",
        "Documentació i projecte d'exemple per facilitar-ne l'adopció i la reproductibilitat.",
      ],
    },
    {
      name: "Sistema d'autenticació SSO",
      description:
        "Disseny i implementació d'un sistema de Single Sign-On com a projecte acadèmic del màster de Ciberseguretat i Privacitat de la UOC. Integra Keycloak mitjançant OpenID Connect i el flux Authorization Code amb PKCE. Inclou validació de state i nonce, gestió de sessions al servidor, verificació de tokens JWT i control d'accés basat en rols.",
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
      status: "Projecte acadèmic",
      engineeringTitle: "Enginyeria",
      engineering: [
        "Integració de Keycloak com a proveïdor d'identitat mitjançant OpenID Connect.",
        "Flux Authorization Code amb PKCE per protegir el procés d'autenticació.",
        "Gestió de sessió al servidor i separació entre la sessió de l'aplicació i els tokens del proveïdor.",
        "Control d'accés basat en rols per protegir els recursos de l'aplicació.",
      ],
      qualityTitle: "Seguretat",
      quality: [
        "Validació de state i nonce per mitigar atacs de falsificació i repetició durant l'autenticació.",
        "Verificació de la signatura i dels claims dels JWT abans de confiar en el seu contingut.",
        "Configuració reproduïble de l'entorn mitjançant Docker.",
      ],
    },
    {
      name: "Portfoli web",
      description:
        "Disseny i desenvolupament d'un portafolis professional interactiu amb un assistent d'IA conversacional. Aplicació desenvolupada amb React i TypeScript, amb backend serverless mitjançant Cloudflare Workers i integració amb l'API de Groq per oferir respostes contextualitzades sobre la meva trajectòria i els meus projectes. Inclou suport multilingüe, disseny responsiu, validació de peticions, control d'ús i proves automatitzades.",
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
      status: "Projecte personal",
      engineeringTitle: "Enginyeria",
      engineering: [
        "Frontend modular desenvolupat amb React, TypeScript i Vite.",
        "Backend serverless desplegat a Cloudflare Workers i integració amb l'API de Groq.",
        "Assistent d'IA amb context professional estructurat i respostes adaptades a l'idioma.",
        "Separació entre la interfície, els serveis de client i la lògica del backend.",
      ],
      qualityTitle: "Qualitat i seguretat",
      quality: [
        "Proves automatitzades amb Vitest i validació estàtica amb ESLint.",
        "Anàlisi de qualitat i dependències mitjançant SonarQube i Snyk.",
        "Validació d'entrades i control d'ús per protegir l'endpoint de l'assistent.",
      ],
    },
  ],
  leadership: [
    {
      title: "Arquitectura i decisions tècniques",
      description:
        "Participació activa en decisions d'arquitectura, evolució de solucions de programari i selecció d'enfocaments tècnics, buscant un equilibri entre mantenibilitat i necessitats del negoci.",
      icon: "architecture",
    },
    {
      title: "Qualitat de codi i revisions",
      description:
        "Revisió de codi, validació tècnica d'implementacions i aplicació de bones pràctiques per millorar la qualitat, la coherència i la mantenibilitat del programari.",
      icon: "code-review",
    },
    {
      title: "Coordinació i planificació",
      description:
        "Coordinació tècnica d'un equip d'aproximadament quatre desenvolupadors, incloent-hi l'assignació i el seguiment de tasques, les estimacions i la priorització de la feina.",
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

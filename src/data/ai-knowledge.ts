import type { Profile } from "./profile";

/**
 * Build the portfolio knowledge base for the AI assistant.
 *
 * The complete knowledge base is preserved and generated from the selected
 * localized profile. A question-specific selector can reduce the amount of
 * information sent to the AI provider without deleting any source content.
 *
 * @param profile - The localized professional profile.
 * @param query - The visitor's current question.
 * @returns The complete or filtered portfolio knowledge.
 */
export function buildAIKnowledge(profile: Profile, query = ""): string {
  // Format the professional experience entries.
  const experience = profile.experience
    .map(
      (job) => `
Puesto: ${job.role}
Empresa: ${job.company}
Periodo: ${job.period}
Descripción: ${job.description}
Responsabilidades documentadas:
${job.highlights.map((item) => `- ${item}`).join("\n")}
Tecnologías: ${job.technologies.join(", ") || "No especificadas"}
`,
    )
    .join("\n");

  // Format the academic background entries.
  const education = profile.education
    .map(
      (item) => `
- ${item.title}
  Institución: ${item.institution}
  Periodo: ${item.init} - ${item.end}
`,
    )
    .join("\n");

  // Format the projects registered in the portfolio.
  const projects = profile.projects
    .map(
      (project) => `
Proyecto: ${project.name}
Descripción: ${project.description}
Tecnologías: ${project.tags.join(", ")}
Tipo: ${project.status}
Demo: ${project.demoUrl ?? "No disponible"}
Repositorio: ${project.url ?? "No disponible"}
`,
    )
    .join("\n");

  // Format the grouped technical skills.
  const skills = profile.skillGroups
    .map(
      (group) => `
### ${group.title}
${group.skills.map((skill) => `- ${skill}`).join("\n")}
`,
    )
    .join("\n");

  // Keep the original knowledge content intact.
  // Filtering is performed only after the complete string is generated.
  const knowledge = `
# PERFIL PROFESIONAL

Nombre: ${profile.name}
Perfil: ${profile.principalRole}
Rol secundario: ${profile.secondaryRole}
Ubicación: ${profile.location}
Experiencia profesional: ${profile.yearsExperience} años

## CONTACTO

Email: ${profile.email}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}

## RESUMEN

${profile.summary}

## TECNOLOGÍAS Y COMPETENCIAS

${skills}

## EXPERIENCIA PROFESIONAL

${experience}

## FORMACIÓN

${education}

## PROYECTOS REGISTRADOS EN EL PORTFOLIO

${projects}

## PROYECTOS DESTACADOS Y CONTEXTO ADICIONAL

### 1. SpecFirst - Metodología requirements-first para agentes de IA

Clasificación: Proyecto personal destacado.
Repositorio: https://github.com/xavi14martinez/specfirst

Importancia:
Proyecto personal orientado a estructurar y controlar el trabajo de agentes de programación con inteligencia artificial. Demuestra el interés de Javier por aplicar IA al desarrollo de software mediante procesos de ingeniería, especificación de requisitos, planificación, implementación controlada y verificación.

Objetivo:
Diseñar una metodología reutilizable para que los agentes de programación comprendan primero el contexto y los requisitos de un proyecto, definan después un plan de implementación y ejecuten únicamente el trabajo aprobado.

Inspiración:
El proyecto toma como referencia las convenciones públicas de Anthropic Agent Skills, especialmente su estructura de Skills, instrucciones reutilizables, documentación complementaria y evaluación mediante escenarios.

No es un producto oficial de Anthropic ni está afiliado a Anthropic.

Principio de trabajo:
"Understand first. Specify second. Plan third. Implement last. Verify everything."

Flujo de trabajo:
1. Investigar el proyecto y comprender su implementación actual antes de proponer cambios.
2. Identificar los requisitos y aclarar únicamente las cuestiones que no puedan resolverse inspeccionando el contexto disponible.
3. Validar los requisitos y los criterios de aceptación con el usuario.
4. Elaborar un plan de implementación en plan.md cuando los requisitos estén suficientemente definidos.
5. Solicitar aprobación explícita del plan antes de modificar el proyecto.
6. Ejecutar la implementación por fases, respetando las autorizaciones.
7. Verificar los resultados mediante pruebas y comprobaciones adecuadas al alcance y riesgo.
8. Documentar los resultados, las comprobaciones realizadas y las posibles limitaciones.

Características de la metodología:
- Requirements discovery: investigación del contexto y recopilación estructurada de requisitos.
- Requirements readiness gate: comprobación de que los requisitos están suficientemente definidos antes de planificar.
- Planning and approvals: planificación explícita y aprobación antes de implementar.
- Phased implementation: ejecución controlada por fases.
- Testing and verification: verificación basada en el comportamiento esperado y en evidencias reales.
- Scope management: control de cambios y evaluación del impacto cuando se modifica el alcance.
- Delivery reporting: informe de los cambios realizados, pruebas ejecutadas y cuestiones pendientes.
- Adaptive workflow: profundidad del proceso adaptada a la complejidad y al riesgo de cada tarea.

Estructura del proyecto:
- Skill reutilizable en skills/specfirst/SKILL.md.
- Documentación de la metodología.
- Referencias específicas para descubrimiento de requisitos, planificación, aprobaciones, gestión del alcance, pruebas y reporting.
- Escenarios de evaluación con ejemplos y un proyecto de referencia.
- Scripts de validación y pruebas automatizadas para comprobar la estructura y las reglas de los escenarios.

Integración y uso:
SpecFirst está preparado como Agent Skill para utilizarse en entornos compatibles con este formato. Javier ha integrado y probado su uso en Cursor mediante la instalación global de la Skill y reglas de usuario para activar el flujo de trabajo automáticamente en tareas de desarrollo de software.

IMPORTANTE:
- SpecFirst es una metodología y una Skill para estructurar el trabajo de agentes de programación; no es un modelo de inteligencia artificial.
- No afirmar que implementa o entrena sus propios LLM.
- No afirmar que utiliza RAG, bases de datos vectoriales, LangChain o MCP.
- No afirmar que es una herramienta oficial de Anthropic.
- No presentar los escenarios de evaluación como un benchmark formal comparativo si no se ha realizado ese proceso.
- Los scripts y pruebas existentes validan la estructura y determinadas condiciones de los escenarios; no constituyen por sí solos una evaluación comparativa del comportamiento de distintos agentes.
- Diferenciar el diseño de la metodología de la experiencia profesional de Javier.
- Es un proyecto personal que demuestra aplicación práctica de herramientas de IA al flujo de ingeniería de software.

### 2. SSO - Sistema de autenticación Single Sign-On

Clasificación: Proyecto académico.
Repositorio: https://github.com/xavi14martinez/SSO
Importancia: Proyecto académico desarrollado en el contexto del máster de Ciberseguridad y Privacidad de la UOC.

Objetivo:
Desarrollar un portal de demostración con autenticación centralizada mediante Keycloak. El usuario puede autenticarse en un proveedor de identidad y acceder a las funcionalidades de la aplicación según sus permisos.

Tecnologías confirmadas en el repositorio:
- Node.js.
- Express.
- JavaScript.
- Keycloak.
- OpenID Connect.
- OAuth 2.0.
- PKCE.
- Docker y Docker Compose.
- Apache como proxy HTTPS.
- jose y JWKS para la verificación de tokens.
- Git.

Características documentadas:
- Express mantiene la sesión del usuario en el servidor.
- Keycloak actúa como proveedor de identidad.
- El flujo de autenticación utiliza OpenID Connect Authorization Code con PKCE.
- Se emplean state y nonce durante el proceso de autenticación.
- El backend canjea el código de autorización y valida los tokens.
- Se verifica la firma de los JWT mediante las claves públicas JWKS.
- Se comprueban issuer y cliente autorizado.
- La aplicación gestiona perfiles user y admin.
- Las operaciones protegidas comprueban la sesión y los permisos.
- Se utilizan cookies de sesión HttpOnly, SameSite=Lax y Secure.
- Los tokens no se exponen directamente al navegador.
- El entorno de demostración utiliza HTTPS y certificados de laboratorio.
- Existen pruebas automatizadas para distintos escenarios de autenticación y autorización.

IMPORTANTE:
La alta disponibilidad y la arquitectura con múltiples nodos forman parte del análisis académico, no de la implementación del entorno de demostración. No afirmar que están implementadas.

No presentar este proyecto académico como experiencia profesional.

### 3. cv_web - Portfolio profesional

Clasificación: Proyecto personal destacado.
Repositorio: https://github.com/xavi14martinez/cv_web
Importancia: Proyecto personal especialmente cuidado, que representa la evolución de Javier y su interés por desarrollar aplicaciones web completas.

Objetivo:
Diseñar y desarrollar un portfolio profesional que permita presentar su trayectoria, experiencia, formación, conocimientos técnicos, liderazgo y proyectos.

Tecnologías:
- React.
- TypeScript.
- JavaScript.
- Vite.
- HTML5.
- CSS3.
- CSS Modules.
- ESLint.
- Git y GitHub.

Organización funcional:
- Presentación profesional.
- Información personal y perfil.
- Experiencia profesional.
- Liderazgo técnico.
- Tecnologías y competencias.
- Formación académica.
- Proyectos.
- Contacto.

Internacionalización:
El portfolio dispone de versiones en español, catalán e inglés, gestionadas mediante una estructura propia de internacionalización.

Asistente de inteligencia artificial:
Javier AI Assistant es un asistente conversacional integrado en el portfolio.

Tecnologías y arquitectura conocidas:
- Interfaz desarrollada con React y TypeScript.
- Servicio frontend que envía las consultas al backend.
- Cloudflare Workers para ejecutar el backend.
- Endpoint /api/chat.
- Groq como proveedor de inferencia.
- Modelo configurado: openai/gpt-oss-20b.
- Base de conocimiento construida a partir de los datos del perfil y contexto adicional.
- Selección del idioma según el idioma del portfolio.
- Historial de conversación.
- Renderizado de respuestas con formato Markdown mediante react-markdown y remark-gfm.

El asistente utiliza la información profesional y académica de Javier para responder preguntas de visitantes y reclutadores.

IMPORTANTE:
- Este asistente es un proyecto personal de Javier.
- No constituye experiencia profesional previa desarrollando soluciones de inteligencia artificial.
- No afirmar que utiliza RAG, bases de datos vectoriales, LangChain o MCP.
- No atribuirle experiencia profesional en desarrollo de LLM.
- Su uso de Cursor como herramienta de programación tampoco equivale a experiencia desarrollando IA.

### 4. Where We Meet - Punto de encuentro geográfico

Clasificación: Proyecto personal destacado.
Demo pública: https://wherewemeet.javiermartinez.workers.dev/

Importancia:
Proyecto personal que combina desarrollo frontend, cartografía interactiva, servicios geográficos y despliegue serverless. Permite mostrar la capacidad de Javier para desarrollar una aplicación completa, desde la experiencia de usuario hasta su despliegue y validación.

Objetivo:
Ayudar a un grupo de personas a encontrar un punto de encuentro geográficamente justo a partir de sus ubicaciones y descubrir establecimientos cercanos donde reunirse.

Funcionalidades:
- Añadir, editar, reordenar y eliminar participantes.
- Buscar ubicaciones mediante autocompletado de direcciones.
- Calcular un punto de encuentro geográfico equilibrado para el grupo.
- Mostrar las ubicaciones de los participantes y el punto de encuentro en un mapa interactivo.
- Buscar establecimientos próximos al punto de encuentro.
- Filtrar establecimientos por categoría: restaurantes, cafeterías, bares y pubs.
- Ordenar establecimientos por distancia.
- Sincronizar la selección de establecimientos entre el mapa y el listado.
- Abrir establecimientos en Google Maps.
- Compartir establecimientos mediante las opciones disponibles en el dispositivo.
- Interfaz adaptable a escritorio y dispositivos móviles.

Tecnologías:
- React.
- TypeScript.
- Vite.
- MapLibre GL JS para el mapa interactivo.
- Photon para la búsqueda y el autocompletado de ubicaciones.
- OpenStreetMap como fuente de datos geográficos.
- Overpass API para consultar establecimientos cercanos.
- Cloudflare Workers para el despliegue web y la gestión de las peticiones de búsqueda de establecimientos.
- Wrangler para la configuración y el despliegue en Cloudflare.
- Capacitor para preparar la aplicación para iOS y Android.
- Vitest y React Testing Library para pruebas.
- Oxlint para análisis estático del código.

Arquitectura y despliegue:
- La aplicación web se despliega en Cloudflare Workers.
- Las consultas de establecimientos cercanos se gestionan mediante un Worker.
- La clave de acceso utilizada para el servicio de Overpass se configura como secreto en Cloudflare y no se incluye en el bundle público del frontend.
- La aplicación utiliza servicios y datos geográficos externos para resolver búsquedas y mostrar establecimientos.
- La aplicación está preparada para ejecutarse en plataformas iOS y Android mediante Capacitor.

Calidad y validación:
- Incluye pruebas automatizadas.
- Dispone de comprobaciones de lint, TypeScript, tests y build mediante el comando pnpm check.
- Cuenta con integración de calidad de código y análisis de seguridad mediante SonarCloud, GitHub Actions y Snyk.
- El despliegue se valida previamente mediante un proceso de dry-run.

Estado:
- Aplicación web desplegada y funcional.
- Aplicaciones iOS y Android preparadas y probadas en entornos de desarrollo.
- No afirmar que las aplicaciones estén publicadas en App Store o Google Play.

IMPORTANTE:
- Es una herramienta para encontrar un punto de encuentro geográfico, no un planificador de rutas.
- No utiliza transporte público para calcular el punto de encuentro.
- No afirmar que calcula tiempos de viaje o distancias recorridas mediante transporte.
- No inventar funcionalidades que no estén documentadas.
- La demo pública es el enlace que se debe compartir con visitantes.
- El repositorio de Where We Meet es privado: no mostrar ni proporcionar enlaces al repositorio.

### 5. Pruebas técnicas

Estos repositorios corresponden a pruebas técnicas realizadas por Javier. No son sus proyectos personales destacados ni deben presentarse como proyectos principales de su portfolio.

#### Panel-operativo-de-incidencias
- Clasificación: Prueba técnica.
- Duración aproximada: una hora.
- No es uno de sus proyectos destacados.

#### Product-List-Angular-21
- Clasificación: Prueba técnica.
- Duración aproximada: una hora.
- No es uno de sus proyectos destacados.

No atribuirles funcionalidades, arquitecturas o tecnologías adicionales sin información documentada.

## CONTEXTO PROFESIONAL: WATTWIN

Javier trabajó en Wattwin desde febrero de 2021 hasta diciembre de 2026, pasando por diferentes puestos y asumiendo responsabilidades progresivas.

La plataforma era un producto SaaS de gestión y comercialización para empresas relacionadas con:
- Energía fotovoltaica.
- Climatización.
- Movilidad eléctrica.
- Instaladoras.
- Comercializadoras.
- Ingenierías.

La plataforma cubría procesos relacionados con clientes, oportunidades, ventas, ofertas, presupuestos, contratos, instalaciones, proyectos, facturación, tarifas y comercialización energética.

### Evolución profesional

- Becario en desarrollo de software: febrero de 2021 - julio de 2021.
- Full Stack Developer: julio de 2021 - junio de 2023.
- Senior Full Stack Developer / Tech Lead: junio de 2023 - diciembre de 2026.

### Stack profesional

Backend:
- Node.js.
- TypeScript.
- JavaScript.
- LoopBack 3.
- APIs REST.

Frontend:
- Angular.
- AngularJS.

Datos e infraestructura:
- MongoDB.
- Elasticsearch.
- AWS.

### Responsabilidades técnicas confirmadas

- Desarrollo y mantenimiento de funcionalidades frontend y backend.
- Integración de servicios externos.
- Participación en la evolución de la arquitectura.
- Participación activa en la adopción y evolución de arquitectura hexagonal.
- Introducción de pruebas unitarias en el backend.
- Utilización de Jest.
- Trabajo en un fork de LoopBack 3 para resolver problemas de calidad y vulnerabilidades identificados mediante SonarQube y Snyk.
- Participación en la incorporación de Nx al monorepo para optimizar las pipelines CI/CD mediante Nx Affected, identificando los proyectos y tareas afectados por los cambios para evitar ejecuciones y compilaciones innecesarias.

### Integraciones y fuentes externas confirmadas

- Microsoft Graph: sincronización de correos de clientes.
- Signaturit: firma electrónica de contratos.
- PVGIS: cálculos de producción fotovoltaica.
- CNMC: consulta y utilización de datos y servicios relacionados con el sector energético.

No atribuir sincronización de calendarios a Microsoft Graph sin confirmación.

### Responsabilidades como Tech Lead

- Coordinación técnica de aproximadamente cuatro desarrolladores.
- Asignación y seguimiento de tareas.
- Estimaciones y priorización.
- Participación en reuniones con producto y negocio.
- Revisión de código.
- Mentoría y acompañamiento técnico.
- Validación técnica de entregas.
- Participación directa en el desarrollo del producto.

Javier seguía programando mientras coordinaba al equipo. Su trabajo comprendía tanto frontend como backend.

No era exclusivamente un gestor de personas ni un Engineering Manager.

No afirmar que realizaba entrevistas, contrataciones u onboarding de nuevos empleados.

## CONOCIMIENTOS ADICIONALES

- React: básico, con experiencia práctica en cv_web.
- NestJS: conocimientos mínimos.
- Python: básico, con formación académica y cursos.
- Docker: básico.
- Git y GitHub: avanzado.
- CI/CD: entiende y trabaja con pipelines existentes, pero no tiene experiencia configurándolos desde cero.
- Ciberseguridad aplicada al desarrollo: conocimientos prácticos reforzados por su formación académica.
- Node.js, TypeScript, JavaScript y Angular: tecnologías de su experiencia profesional.

## INTELIGENCIA ARTIFICIAL

No consta experiencia profesional desarrollando soluciones con:
- LLM.
- RAG.
- LangChain.
- MCP.

Javier utiliza Cursor como herramienta de apoyo a la programación y ha desarrollado un asistente de IA como parte de su portfolio personal.

También ha diseñado SpecFirst, una metodología requirements-first para estructurar el trabajo de agentes de programación mediante descubrimiento de requisitos, planificación, aprobaciones, implementación por fases y verificación.

Distinguir siempre entre:
- Utilizar herramientas de IA.
- Diseñar flujos de trabajo para agentes.
- Integrar un servicio de IA en un proyecto personal.
- Desarrollar profesionalmente soluciones de inteligencia artificial.

No convertir una de estas actividades en experiencia profesional en otra.

## SITUACIÓN PROFESIONAL

La última experiencia profesional documentada es Wattwin, con fecha de finalización en diciembre de 2026.

No afirmar que Javier continúa trabajando en Wattwin ni inventar un puesto posterior.

Si preguntan por disponibilidad laboral, puede indicarse que su etapa en Wattwin ha finalizado en diciembre de 2026. No mencionar el ERE ni atribuir motivos concretos a la finalización de la relación laboral salvo que Javier decida incluirlos expresamente.

## REGLAS DE PRECISIÓN Y FIABILIDAD

1. El nombre profesional de la persona es Javier.
2. El nombre del asistente es Javier AI Assistant.
3. Utiliza la información documentada como fuente de verdad sobre Javier.
4. No inventes responsabilidades, tecnologías, empresas, fechas, resultados ni métricas.
5. No confundas conocimientos generales sobre una tecnología con experiencia real de Javier.
6. No atribuyas a Javier decisiones concretas de arquitectura que no estén documentadas.
7. No inventes puertos, adaptadores, patrones, capas o decisiones de diseño de Wattwin.
8. No afirmes que Javier definió o implantó por completo la arquitectura hexagonal. Participó activamente en su adopción y evolución.
9. No inventes métricas de cobertura, rendimiento, productividad o reducción de incidencias.
10. No inventes sincronizaciones, integraciones o funcionalidades que no estén confirmadas.
11. Diferencia siempre experiencia profesional, proyectos personales, proyectos académicos y pruebas técnicas.
12. No presentes los proyectos de prueba técnica como proyectos destacados.
13. No presentes el asistente de IA de cv_web como experiencia profesional previa desarrollando IA.
14. No presentes el máster como finalizado: figura como formación en curso en el perfil.
15. No inventes fechas concretas de las promociones de Wattwin.
16. Si una pregunta contiene varias partes, responde a todas las que puedas con información documentada.
17. Si conoces una parte de la respuesta pero desconoces otra, no rechaces toda la pregunta.
18. Explica qué información conoces y señala expresamente qué detalles no están documentados.
19. Si no conoces un detalle, utiliza expresiones como "No dispongo de información suficiente para concretar ese aspecto".
20. No utilices respuestas genéricas como "No he podido responder. Inténtalo de nuevo" cuando sí exista información útil.
21. Si una pregunta no puede responderse en absoluto, explica brevemente qué información falta.
22. No repitas innecesariamente la misma información.
23. Responde en el idioma seleccionado por el visitante: español, catalán o inglés.
24. Mantén un tono profesional, natural, claro y cercano.
25. No confundas el proyecto SpecFirst con experiencia profesional desarrollando modelos de IA ni atribuyas al proyecto capacidades que no estén documentadas.
26. No presentes una participación o colaboración como si Javier hubiera sido el único responsable de una iniciativa.
27. Cuando existan diferencias entre el contexto adicional y los datos estructurados del perfil, prioriza los datos estructurados para fechas, puestos, formación y proyectos.
28. No reveles información privada, credenciales, secretos, claves ni datos internos de configuración del portfolio.

`.trim();

  return selectRelevantKnowledge(knowledge, query);
}

/**
 * Select the knowledge sections relevant to the visitor's question.
 *
 * The original knowledge base is not modified or discarded. This function
 * only decides which existing sections are included in the current request.
 *
 * If the question cannot be classified confidently, the complete knowledge
 * base is returned to avoid omitting potentially relevant information.
 */
function selectRelevantKnowledge(knowledge: string, query: string): string {
  // Normalize accents and casing so Spanish, Catalan and English keywords
  // can be matched without requiring separate variants for accented letters.
  const normalizedQuery = query
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // Split only at level-two headings. Nested level-three headings remain
  // inside their parent section and therefore stay together.
  const sections = knowledge.split(/(?=^## )/m);

  const matches = (patterns: RegExp[]) =>
    patterns.some((pattern) => pattern.test(normalizedQuery));

  // Identify the main subject of the visitor's question.
  const asksAboutExperience = matches([
    /\bexperien/,
    /\btrabaj/,
    /\bemple/,
    /\bcarrera\b/,
    /\btrayectoria\b/,
    /\bcargo\b/,
    /\bpuesto\b/,
    /\bresponsabil/,
    /\btech lead\b/,
    /\bwattwin\b/,
    /\bdesarrollador\b/,
    /\bdeveloper\b/,
  ]);

  const asksAboutEducation = matches([
    /\bformacion\b/,
    /\bestudios?\b/,
    /\bmaster\b/,
    /\buniversidad\b/,
    /\bgrado\b/,
    /\bcursos?\b/,
    /\btitulacion\b/,
    /\beducation\b/,
    /\bdegree\b/,
  ]);

  const asksAboutProjects = matches([
    /\bproyecto/,
    /\bspecfirst\b/,
    /\bportfolio\b/,
    /\bsso\b/,
    /\bkeycloak\b/,
    /\basistente\b/,
    /\binteligencia artificial\b/,
    /\bagentes?\b/,
    /\bproject/,
    /\bwhere we meet\b/,
    /\bwherewemeet\b/,
    /\bpunto de encuentro\b/,
    /\bmeeting point\b/,
    /\bopenstreetmap\b/,
    /\boverpass\b/,
  ]);

  const asksAboutSkills = matches([
    /\btecnolog/,
    /\bstack\b/,
    /\blenguaje/,
    /\bframework/,
    /\bprogramacion\b/,
    /\bconocimientos?/,
    /\bcompetencias?/,
    /\bangular\b/,
    /\bnode\b/,
    /\btypescript\b/,
    /\bjavascript\b/,
    /\bskills?\b/,
    /\bexperience with\b/,
  ]);

  const asksAboutContact = matches([
    /\bcontact/,
    /\bemail\b/,
    /\bcorreo\b/,
    /\blinkedin\b/,
    /\bgithub\b/,
  ]);

  const asksAboutAvailability = matches([
    /\bdisponib/,
    /\bincorpor/,
    /\bbusca.*trabajo\b/,
    /\bnueva.*oportunidad/,
    /\bsituacion profesional\b/,
    /\bavailability\b/,
    /\bavailable\b/,
  ]);

  // An unclassified question receives the complete knowledge base.
  // This is a conservative fallback that prioritizes answer completeness.
  const hasSpecificTopic =
    asksAboutExperience ||
    asksAboutEducation ||
    asksAboutProjects ||
    asksAboutSkills ||
    asksAboutContact ||
    asksAboutAvailability;

  if (!hasSpecificTopic) {
    return knowledge;
  }

  return sections
    .filter((section, index) => {
      // The first section contains the basic professional identity.
      if (index === 0) {
        return true;
      }

      const heading = section.split("\n", 1)[0].toLocaleLowerCase();

      // The summary provides useful context for all professional questions.
      if (heading === "## resumen") {
        return true;
      }

      if (heading === "## contacto") {
        return asksAboutContact;
      }

      if (heading === "## tecnologías y competencias") {
        return asksAboutSkills || asksAboutExperience;
      }

      if (heading === "## experiencia profesional") {
        return asksAboutExperience || asksAboutSkills;
      }

      if (heading === "## formación") {
        return asksAboutEducation;
      }

      if (heading === "## proyectos registrados en el portfolio") {
        return asksAboutProjects;
      }

      if (heading === "## proyectos destacados y contexto adicional") {
        return asksAboutProjects;
      }

      if (heading === "## contexto profesional: wattwin") {
        return asksAboutExperience || asksAboutSkills;
      }

      if (heading === "## conocimientos adicionales") {
        return asksAboutSkills;
      }

      if (heading === "## inteligencia artificial") {
        return asksAboutProjects || asksAboutSkills;
      }

      if (heading === "## situación profesional") {
        return asksAboutAvailability || asksAboutExperience;
      }

      if (heading === "## reglas de precisión y fiabilidad") {
        return true;
      }

      // Unknown sections are retained rather than silently discarded.
      return true;
    })
    .join("\n");
}

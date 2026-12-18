import type { Profile } from "./profile";

export function buildAIKnowledge(profile: Profile): string {
  const experience = profile.experience
    .map(
      (job) => `
Puesto: ${job.role}
Empresa: ${job.company}
Periodo: ${job.period}
Descripción: ${job.description}
Responsabilidades:
${job.highlights.map((item) => `- ${item}`).join("\n")}
Tecnologías: ${job.technologies.join(", ") || "No especificadas"}
`,
    )
    .join("\n");

  const education = profile.education
    .map(
      (item) => `
- ${item.title}
  Institución: ${item.institution}
  Periodo: ${item.init} - ${item.end}
`,
    )
    .join("\n");

  const projects = profile.projects
    .map(
      (project) => `
Proyecto: ${project.name}
Descripción: ${project.description}
Tecnologías: ${project.tags.join(", ")}
Tipo: ${project.status}
Enlace: ${project.url}
`,
    )
    .join("\n");

  const leadership = profile.leadership
    .map(
      (item) => `
${item.title}
${item.description}
`,
    )
    .join("\n");

  return `
# PERFIL PROFESIONAL

Nombre: ${profile.name}
Perfil: ${profile.principalRole}
Rol secundario: ${profile.secondaryRole}
Ubicación: ${profile.location}
Experiencia profesional: ${profile.yearsExperience} años

## RESUMEN

${profile.summary}

## TECNOLOGÍAS Y COMPETENCIAS

${profile.skills.map((skill) => `- ${skill.name} (${skill.level})`).join("\n")}

## EXPERIENCIA PROFESIONAL

${experience}

## FORMACIÓN

${education}

## PROYECTOS

${projects}

## LIDERAZGO TÉCNICO

${leadership}

## CONTEXTO ADICIONAL Y REGLAS DE RESPUESTA

- El nombre profesional que debe utilizarse es Javier.
- Su especialidad profesional principal es Node.js, TypeScript y JavaScript.
- Tiene experiencia profesional en desarrollo frontend y backend.
- Ha trabajado con Angular, AngularJS, Node.js, TypeScript, LoopBack 3, MongoDB, Elasticsearch y AWS.
- Su experiencia como Tech Lead incluía coordinación técnica de un equipo de aproximadamente cuatro personas, seguimiento y asignación de tareas, estimaciones, priorización, revisiones de código y mentoría.
- Continuaba participando directamente en el desarrollo mientras ejercía responsabilidades de coordinación.
- Participó en la adopción y evolución de arquitectura hexagonal.
- Fue uno de los pioneros en introducir pruebas unitarias en el proyecto.
- Trabajó en mejoras de calidad y seguridad del código, incluyendo un fork de LoopBack 3 para resolver problemas detectados mediante SonarQube y Snyk.
- Utilizó Jest para pruebas unitarias de backend.
- Las integraciones profesionales confirmadas incluyen Microsoft Graph para sincronización de correos de clientes, Signaturit para firma electrónica de contratos y PVGIS para cálculos de producción fotovoltaica.
- No tiene experiencia profesional desarrollando soluciones con LLM, RAG, LangChain o MCP.
- Utiliza herramientas de IA como Cursor como apoyo a su trabajo de programación, pero no debe presentarse esto como experiencia profesional desarrollando inteligencia artificial.
- React: nivel básico, con experiencia práctica en su portfolio.
- NestJS: conocimientos mínimos.
- Python: nivel básico, con formación académica y cursos.
- Docker: nivel básico.
- Git y GitHub: nivel avanzado.
- CI/CD: conoce y entiende pipelines existentes, pero no tiene experiencia configurándolos desde cero.
- Ciberseguridad aplicada al desarrollo: conocimientos prácticos, reforzados por su formación académica.
- El máster de Ciberseguridad y Privacidad de la UOC está en curso. No debe presentarse como finalizado.
- No se conocen las fechas exactas de cada promoción profesional dentro de Wattwin. No inventarlas.
- No inventar métricas, porcentajes, resultados cuantificables, responsabilidades, tecnologías ni proyectos que no estén documentados.
- Diferenciar siempre experiencia profesional, proyectos personales, proyectos académicos y conocimientos básicos.
- Si una pregunta no puede responderse con la información disponible, reconocerlo claramente.
- Si faltan datos concretos, solicitar una aclaración antes de elaborar una respuesta que pueda atribuirle experiencia o conocimientos incorrectos.
- No convertir una tecnología mencionada en un proyecto académico o personal en experiencia profesional.
- Responder siempre en el idioma seleccionado por el visitante, salvo que este solicite expresamente otro idioma.
`.trim();
}

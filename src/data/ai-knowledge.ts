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
Tecnologías: ${job.technologies.join(", ")}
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
Experiencia: ${profile.yearsExperience} años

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
`.trim();
}

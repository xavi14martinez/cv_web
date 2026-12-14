import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  return (
    <section className="section container" id="proyectos">
      <SectionTitle
        eyebrow="05 / PROYECTOS"
        title="Trabajo en construcción."
        description="Una selección de proyectos, experimentos y soluciones técnicas. Esta sección está preparada para incorporar tus trabajos reales."
      />
      <div className="projects-grid">
        {profile.projects.map((project, index) => (
          <article className="project-card" key={project.name}>
            <div className="project-top">
              <FolderGit2 size={24} />
              <span>0{index + 1}</span>
            </div>
            <span className="project-status">{project.status}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            {project.url && (
              <a
                className="project-link"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                Ver proyecto <ArrowUpRight size={16} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

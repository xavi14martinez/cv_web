import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Projects.module.css";

export default function Projects() {
  const { profile, copy } = useI18n();

  return (
    <section className="section container" id="proyectos">
      <SectionTitle
        eyebrow={copy.projects.eyebrow}
        title={copy.projects.title}
        description={copy.projects.description}
      />
      <div className={styles.grid}>
        {profile.projects.map((project, index) => (
          <article className={styles.card} key={project.name}>
            <div className={styles.top}>
              <FolderGit2 size={24} />
              <span>0{index + 1}</span>
            </div>
            <span className={styles.status}>{project.status}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span className={styles.tag} key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            {project.url && (
              <a
                className={styles.link}
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                {copy.projects.view} <ArrowUpRight size={16} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

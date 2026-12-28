import { useCallback, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2 } from "lucide-react";
import { useI18n } from "../../i18n/useI18n";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Projects.module.css";

/**
 * Renders the projects section with a navigable project carousel.
 */
export default function Projects() {
  const { profile, copy } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);

  const projects = profile.projects;
  const projectCount = projects.length;

  /**
   * Moves the carousel to the previous or next project.
   * Navigation wraps around when reaching either end.
   */
  const goToProject = useCallback(
    (direction: -1 | 1) => {
      if (projectCount <= 1) return;

      setActiveIndex((current) => {
        return (current + direction + projectCount) % projectCount;
      });
    },
    [projectCount],
  );

  /**
   * Calculates the visual position of a project relative to the active card.
   */
  const getPosition = (index: number) => {
    if (projectCount <= 1) return "active";

    let distance = (index - activeIndex + projectCount) % projectCount;

    if (distance > projectCount / 2) {
      distance -= projectCount;
    }

    if (distance === 0) return "active";
    if (distance === -1) return "previous";
    if (distance === 1) return "next";

    if (Math.abs(distance) === 2) return "far";

    return "hidden";
  };

  return (
    <section className="section container" id="proyectos">
      <SectionTitle
        eyebrow={copy.projects.eyebrow}
        title={copy.projects.title}
        description={copy.projects.description}
      />

      <div className={styles.carousel}>
        <div className={styles.carouselStage}>
          <div className={styles.controls}>
            <button
              className={styles.arrow}
              type="button"
              onClick={() => goToProject(-1)}
              disabled={projectCount <= 1}
              aria-label={copy.projects.previous}
            >
              <ChevronLeft size={22} />
            </button>

            <button
              className={styles.arrow}
              type="button"
              onClick={() => goToProject(1)}
              disabled={projectCount <= 1}
              aria-label={copy.projects.next}
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className={styles.track}>
            {projects.map((project, index) => {
              const position = getPosition(index);
              const isActive = position === "active";

              return (
                <article
                  className={`${styles.card} ${styles[`card${position.charAt(0).toUpperCase()}${position.slice(1)}`]}`}
                  key={project.name}
                  aria-hidden={!isActive}
                >
                  <div className={styles.top}>
                    <div className={styles.projectHeading}>
                      <FolderGit2 size={21} />
                      <h3>{project.name}</h3>
                    </div>

                    <span className={styles.status}>{project.status}</span>
                  </div>

                  <p className={styles.description}>{project.description}</p>

                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span className={styles.tag} key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className={styles.links}>
                    {project.url && (
                      <a
                        className={styles.link}
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                      >
                        {copy.projects.view} <ArrowUpRight size={16} />
                      </a>
                    )}

                    {project.demoUrl && (
                      <a
                        className={styles.link}
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                      >
                        {copy.projects.demo} <ArrowUpRight size={16} />
                      </a>
                    )}

                    {project.npmUrl && (
                      <a
                        className={styles.link}
                        href={project.npmUrl}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isActive ? 0 : -1}
                      >
                        {copy.projects.npm} <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

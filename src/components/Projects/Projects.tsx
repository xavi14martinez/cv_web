import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, FolderGit2 } from "lucide-react";
import { useI18n } from "../../i18n/useI18n";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Projects.module.css";

export default function Projects() {
  const { profile, copy } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(2);

  const projects = profile.projects;
  const pageCount = Math.max(1, Math.ceil(projects.length / cardsPerPage));

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 680px)");

    const updateLayout = () => {
      setCardsPerPage(mediaQuery.matches ? 1 : 2);
      setActivePage(0);
      trackRef.current?.scrollTo({ left: 0 });
    };

    updateLayout();
    mediaQuery.addEventListener("change", updateLayout);

    return () => mediaQuery.removeEventListener("change", updateLayout);
  }, []);

  const goToPage = useCallback(
    (page: number) => {
      const track = trackRef.current;
      if (!track) return;

      const nextPage = Math.max(0, Math.min(page, pageCount - 1));
      const firstCard = track.children[nextPage * cardsPerPage] as
        HTMLElement | undefined;

      if (!firstCard) return;

      track.scrollTo({
        left: firstCard.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });

      setActivePage(nextPage);
    },
    [cardsPerPage, pageCount],
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const page = Math.round(track.scrollLeft / track.clientWidth);
    setActivePage(Math.min(page, pageCount - 1));
  }, [pageCount]);

  return (
    <section className="section container" id="proyectos">
      <SectionTitle
        eyebrow={copy.projects.eyebrow}
        title={copy.projects.title}
        description={copy.projects.description}
      />

      <div className={styles.carousel}>
        <div className={styles.controls}>
          <span className={styles.counter}>
            {String(activePage + 1).padStart(2, "0")} /{" "}
            {String(pageCount).padStart(2, "0")}
          </span>

          <div className={styles.arrows}>
            <button
              className={styles.arrow}
              type="button"
              onClick={() => goToPage(activePage - 1)}
              disabled={activePage === 0}
              aria-label={copy.projects.previous}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              className={styles.arrow}
              type="button"
              onClick={() => goToPage(activePage + 1)}
              disabled={activePage >= pageCount - 1}
              aria-label={copy.projects.next}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className={styles.track} ref={trackRef} onScroll={handleScroll}>
          {projects.map((project) => (
            <article className={styles.card} key={project.name}>
              <div className={styles.top}>
                <div className={styles.projectHeading}>
                  <FolderGit2 size={21} />
                  <h3>{project.name}</h3>
                </div>

                <span className={styles.status}>{project.status}</span>
              </div>

              <p>{project.description}</p>

              {project.engineering.length > 0 && (
                <div className={styles.details}>
                  <h4>{project.engineeringTitle}</h4>
                  <ul>
                    {project.engineering.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.quality.length > 0 && (
                <div className={styles.details}>
                  <h4>{project.qualityTitle}</h4>
                  <ul>
                    {project.quality.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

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
                  >
                    {copy.projects.demo} <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

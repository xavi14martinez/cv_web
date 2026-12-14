import { BriefcaseBusiness, FileText } from "lucide-react";
import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Experience.module.css";

export default function Experience() {
  const { profile, copy } = useI18n();

  return (
    <section className="section section-muted" id="experiencia">
      <div className="container">
        <SectionTitle
          eyebrow={copy.experience.eyebrow}
          title={copy.experience.title}
          description={copy.experience.description}
        />

        <div className={styles.timeline}>
          {profile.experience.map((job) => (
            <article className={styles.item} key={`${job.company}-${job.role}`}>
              <div className={styles.marker}>
                <BriefcaseBusiness size={18} />
              </div>

              <div className={styles.card}>
                <div className={styles.top}>
                  <div>
                    <h3>{job.role}</h3>
                    <p className={styles.company}>{job.company}</p>
                  </div>
                  <span className={styles.period}>{job.period}</span>
                </div>

                <p className={styles.description}>{job.description}</p>

                {job.highlights.length > 0 && (
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {job.technologies.length > 0 && (
                  <div className={styles.tags}>
                    {job.technologies.map((tag) => (
                      <span className={styles.tag} key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {job.recommendation && (
                  <a
                    href="/documents/Recomendación_Tellmebye.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.recommendation}
                  >
                    <FileText size={17} />
                    {copy.experience.recommendation}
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

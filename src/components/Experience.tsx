import { BriefcaseBusiness, FileText } from "lucide-react";
import { useI18n } from "../i18n/LanguageProvider";
import SectionTitle from "./SectionTitle";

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

        <div className="timeline">
          {profile.experience.map((job) => (
            <article className="timeline-item" key={`${job.company}-${job.role}`}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={18} />
              </div>

              <div className="experience-card">
                <div className="experience-top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                  </div>
                  <span className="period">{job.period}</span>
                </div>

                <p className="experience-description">{job.description}</p>

                {job.highlights.length > 0 && (
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {job.technologies.length > 0 && (
                  <div className="tag-list">
                    {job.technologies.map((tag) => (
                      <span className="tag" key={tag}>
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
                    className="recommendation-link"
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

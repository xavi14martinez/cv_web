import { BriefcaseBusiness } from "lucide-react";
import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section className="section section-muted" id="experiencia">
      <div className="container">
        <SectionTitle
          eyebrow="02 / EXPERIENCIA"
          title="Experiencia profesional."
          description="Mi recorrido construyendo y evolucionando aplicaciones web."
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
                <ul>
                  {job.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tag-list">
                  {job.technologies.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

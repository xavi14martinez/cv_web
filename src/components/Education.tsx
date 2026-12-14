import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section className="section section-muted" id="formacion">
      <div className="container">
        <SectionTitle
          eyebrow="04 / FORMACIÓN"
          title="Aprendizaje continuo."
          description="Formación académica y especialización técnica."
        />

        <div className="education-grid">
          {profile.education.map((item) => (
            <article className="education-card" key={item.title}>
              <div className="education-logo">
                <img src={item.logo} alt={`Logo de ${item.institution}`} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <div className="education-date">
                <span>{item.init}</span> - <span>{item.end}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useI18n } from "../i18n/LanguageProvider";
import SectionTitle from "./SectionTitle";

export default function Education() {
  const { profile, copy } = useI18n();

  return (
    <section className="section section-muted" id="formacion">
      <div className="container">
        <SectionTitle
          eyebrow={copy.education.eyebrow}
          title={copy.education.title}
          description={copy.education.description}
        />

        <div className="education-grid">
          {profile.education.map((item) => (
            <article className="education-card" key={item.title}>
              <div className="education-logo">
                <img src={item.logo} alt={`${copy.education.logoAlt} ${item.institution}`} />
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

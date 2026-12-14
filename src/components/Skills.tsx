import { useI18n } from "../i18n/LanguageProvider";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  const { profile, copy } = useI18n();

  return (
    <section className="section container" id="tecnologias">
      <SectionTitle
        eyebrow={copy.skills.eyebrow}
        title={copy.skills.title}
        description={copy.skills.description}
      />
      <div className="skills-grid">
        {profile.skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-symbol">{skill.name.slice(0, 2).toUpperCase()}</span>
            <div>
              <strong>{skill.name}</strong>
              <small>{skill.level}</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

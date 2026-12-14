import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section className="section container" id="tecnologias">
      <SectionTitle
        eyebrow="04 / TECNOLOGÍAS"
        title="Mi caja de herramientas."
        description="Tecnologías y herramientas con las que trabajo o he trabajado en proyectos profesionales."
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

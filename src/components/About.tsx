import { Code2, Layers3, Users } from "lucide-react";
import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

const strengths = [
  {
    icon: Code2,
    title: "Desarrollo Full Stack",
    text: "Experiencia trabajando tanto en frontend como en backend.",
  },
  {
    icon: Layers3,
    title: "Visión técnica",
    text: "Interés por la arquitectura, la mantenibilidad y la calidad del software.",
  },
  {
    icon: Users,
    title: "Coordinación",
    text: "Colaboración y coordinación técnica para avanzar como equipo.",
  },
];

export default function About() {
  return (
    <section className="section container" id="sobre-mi">
      <SectionTitle
        eyebrow="01 / SOBRE MÍ"
        title="Tecnología con propósito."
        description="Una visión global del producto, desde la arquitectura hasta la experiencia de usuario."
      />
      <div className="about-grid">
        <div className="about-copy">
          <p>{profile.summary}</p>
          <p>
            Disfruto afrontando retos técnicos, aprendiendo nuevas herramientas y
            transformando necesidades complejas en soluciones claras y útiles.
          </p>
        </div>
        <div className="strength-list">
          {strengths.map(({ icon: Icon, title, text }) => (
            <article className="strength-item" key={title}>
              <div className="icon-box">
                <Icon size={20} />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

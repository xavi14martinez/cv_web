import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const emailIsPlaceholder = profile.email.includes("ejemplo.com");
  return (
    <section className="section contact-section" id="contacto">
      <div className="container">
        <SectionTitle
          eyebrow="07 / CONTACTO"
          title="¿Hablamos de tu próximo proyecto?"
          description="Estoy abierto a nuevas oportunidades profesionales y a conocer proyectos interesantes."
        />
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowUpRight size={22} />
        </a>
        {emailIsPlaceholder && (
          <p className="placeholder-note">
            Recuerda sustituir este correo por tu dirección real en src/data/profile.ts.
          </p>
        )}
        <div className="social-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
          )}
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} /> Email
          </a>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "../data/profile";

export default function Hero() {
  return (
    <section className="hero container" id="inicio">
      <div className="hero-copy">
        <div className="availability">
          <span /> DISPONIBLE PARA NUEVOS PROYECTOS
        </div>
        <p className="hero-intro">Hola, soy</p>
        <h1>
          {profile.name}
          <span></span>
        </h1>
        <h2>
          {profile.principalRole} ·{" "}
          <span className="gradient-text">{profile.secondaryRole}</span>
        </h2>
        <p className="hero-description">{profile.tagline}</p>
        <div className="hero-meta">
          <MapPin size={16} /> {profile.location}
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#contacto">
            Hablemos <ArrowUpRight size={17} />
          </a>
          <a
            className="button button-secondary"
            href="/documents/CV_Javier_Martinez_Abril.pdf"
            download
          >
            Descargar CV <Download size={17} />
          </a>
        </div>
        <a className="scroll-cue" href="#sobre-mi">
          <ArrowDown size={16} /> DESCUBRIR MÁS
        </a>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <img
            src="/images/profile.jpg"
            alt={`Fotografía profesional de ${profile.name}`}
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement?.classList.add("portrait-placeholder");
            }}
          />
        </div>
        <div className="floating-card card-experience">
          <strong>{profile.yearsExperience}</strong>
          <span>AÑOS DE EXPERIENCIA</span>
        </div>
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
      </div>
    </section>
  );
}

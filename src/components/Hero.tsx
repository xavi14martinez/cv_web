import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { useI18n } from "../i18n/LanguageProvider";

export default function Hero() {
  const { profile, copy } = useI18n();

  return (
    <section className="hero container" id="inicio">
      <div className="hero-copy">
        <div className="availability">
          <span /> {copy.hero.available}
        </div>
        <p className="hero-intro">{copy.hero.greeting}</p>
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
            {copy.hero.talk} <ArrowUpRight size={17} />
          </a>
          <a
            className="button button-secondary"
            href="/documents/CV_Javier_Martinez_Abril.pdf"
            download
          >
            {copy.hero.downloadCv} <Download size={17} />
          </a>
        </div>
        <a className="scroll-cue" href="#sobre-mi">
          <ArrowDown size={16} /> {copy.hero.discover}
        </a>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <img
            src="/images/profile.jpg"
            alt={`${copy.hero.photoAlt} ${profile.name}`}
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.parentElement?.classList.add("portrait-placeholder");
            }}
          />
        </div>
        <div className="floating-card card-experience">
          <strong>{profile.yearsExperience}</strong>
          <span>{copy.hero.years}</span>
        </div>
        <div className="visual-orbit orbit-one" />
        <div className="visual-orbit orbit-two" />
      </div>
    </section>
  );
}

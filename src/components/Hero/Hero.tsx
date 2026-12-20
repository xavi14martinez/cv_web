import { useState } from "react";
import { ArrowDown, ArrowUpRight, Download, MapPin, Sparkles } from "lucide-react";
import { useI18n } from "../../i18n/useI18n";
import styles from "./Hero.module.css";

const technologies = [
  "Node.js",
  "TypeScript",
  "Angular",
  "React",
  "REST APIs",
  "Architecture",
];

export default function Hero() {
  const { profile, copy } = useI18n();
  const [imageError, setImageError] = useState(false);

  return (
    <section className={`${styles.hero} container`} id="inicio">
      <div className={styles.content}>
        <div className={styles.availability}>
          <span className={styles.dot} />
          <span>{copy.hero.available}</span>
        </div>

        <p className={styles.intro}>
          <span className={styles.introLine} />
          {copy.hero.greeting}
        </p>

        <h1 className={styles.name}>
          {profile.name}
          <span className={styles.nameAccent}>.</span>
        </h1>

        <div className={styles.roles}>
          <h2>
            {profile.principalRole} ·{" "}
            <span className={styles.gradient}>{profile.secondaryRole}</span>
          </h2>
        </div>

        <p className={styles.description}>{profile.tagline}</p>

        <div className={styles.technologies} aria-label={copy.hero.technologiesLabel}>
          {technologies.map((technology) => (
            <span className={styles.technology} key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <div className={styles.meta}>
          <MapPin size={16} aria-hidden="true" />
          <span>
            {profile.location}
            <span className={styles.workMode}>{copy.hero.workMode}</span>
          </span>
        </div>

        <div className={styles.actions}>
          <a className={`${styles.button} ${styles.primary}`} href="#contacto">
            {copy.hero.talk}
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>

          <a
            className={`${styles.button} ${styles.secondary}`}
            href="/documents/CV_Javier_Martinez_Abril.pdf"
            download
          >
            {copy.hero.downloadCv}
            <Download size={17} aria-hidden="true" />
          </a>
        </div>

        <a className={styles.scrollCue} href="#sobre-mi">
          <ArrowDown size={16} aria-hidden="true" />
          {copy.hero.discover}
        </a>
      </div>

      <div className={styles.visual}>
        <div className={styles.visualGlow} />

        <div className={styles.photoFrame}>
          <div className={styles.photoTopLine}>
            <span />
            <span />
            <span />
          </div>

          <div
            className={`${styles.portrait} ${imageError ? styles.portraitFallback : ""}`}
          >
            {!imageError && (
              <img
                src="/images/profile.jpg"
                alt={`${copy.hero.photoAlt} ${profile.name}`}
                onError={() => setImageError(true)}
              />
            )}
          </div>

          <div className={styles.photoFooter}>
            <span>{profile.name}</span>
            <span>{copy.hero.profileRole}</span>
          </div>
        </div>

        <div className={styles.experienceCard}>
          <span className={styles.cardLabel}>{copy.hero.experienceLabel}</span>
          <strong>{profile.yearsExperience}</strong>
          <span className={styles.cardDescription}>{copy.hero.years}</span>
        </div>

        <div className={styles.roleCard}>
          <span className={styles.roleCardIcon}>
            <Sparkles size={17} aria-hidden="true" />
          </span>
          <span>
            <strong>{profile.secondaryRole}</strong>
            <small>{copy.hero.leadershipLabel}</small>
          </span>
        </div>

        <div className={styles.orbit} aria-hidden="true">
          <span className={styles.orbitOne} />
          <span className={styles.orbitTwo} />
        </div>
      </div>
    </section>
  );
}

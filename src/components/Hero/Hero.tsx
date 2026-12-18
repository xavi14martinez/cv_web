import { useState } from "react";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { useI18n } from "../../i18n/useI18n";
import styles from "./Hero.module.css";

export default function Hero() {
  const { profile, copy } = useI18n();
  const [imageError, setImageError] = useState(false);

  return (
    <section className={`${styles.hero} container`} id="inicio">
      <div>
        <div className={styles.availability}>
          <span className={styles.dot} />
          <span>{copy.hero.available}</span>
        </div>
        <p className={styles.intro}>{copy.hero.greeting}</p>
        <h1>
          {profile.name}
          <span></span>
        </h1>
        <h2>
          {profile.principalRole} ·{" "}
          <span className={styles.gradient}>{profile.secondaryRole}</span>
        </h2>
        <p className={styles.description}>{profile.tagline}</p>
        <div className={styles.meta}>
          <MapPin size={16} />
          <span>
            {profile.location}
            <span className={styles.workMode}>{copy.hero.workMode}</span>
          </span>
        </div>
        <div className={styles.actions}>
          <a className={`${styles.button} ${styles.primary}`} href="#contacto">
            {copy.hero.talk} <ArrowUpRight size={17} />
          </a>
          <a
            className={`${styles.button} ${styles.secondary}`}
            href="/documents/CV_Javier_Martinez_Abril.pdf"
            download
          >
            {copy.hero.downloadCv} <Download size={17} />
          </a>
        </div>
        <a className={styles.scrollCue} href="#sobre-mi">
          <ArrowDown size={16} /> {copy.hero.discover}
        </a>
      </div>
      <div className={styles.visual}>
        <div className={`${styles.portrait} ${imageError ? "portrait-placeholder" : ""}`}>
          {!imageError && (
            <img
              src="/images/profile.jpg"
              alt={`${copy.hero.photoAlt} ${profile.name}`}
              onError={() => setImageError(true)}
            />
          )}
        </div>
        <div className={styles.floatingCard}>
          <strong>{profile.yearsExperience}</strong>
          <span>{copy.hero.years}</span>
        </div>
        <div className={`${styles.orbit} ${styles.orbitOne}`} />
        <div className={`${styles.orbit} ${styles.orbitTwo}`} />
      </div>
    </section>
  );
}

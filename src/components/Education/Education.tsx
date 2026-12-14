import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Education.module.css";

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

        <div className={styles.grid}>
          {profile.education.map((item) => (
            <article className={styles.card} key={item.title}>
              <div className={styles.logo}>
                <img
                  src={item.logo}
                  alt={`${copy.education.logoAlt} ${item.institution}`}
                />
              </div>

              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <div className={styles.date}>
                <span>{item.init}</span> - <span>{item.end}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

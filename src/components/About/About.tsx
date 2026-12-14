import { Code2, Layers3, Users } from "lucide-react";
import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./About.module.css";

const strengthIcons = [Code2, Layers3, Users];

export default function About() {
  const { profile, copy } = useI18n();

  return (
    <section className="section container" id="sobre-mi">
      <SectionTitle
        eyebrow={copy.about.eyebrow}
        title={copy.about.title}
        description={copy.about.description}
      />
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p>{profile.summary}</p>
          <p>{copy.about.extra}</p>
        </div>
        <div className={styles.list}>
          {copy.about.strengths.map(({ title, text }, index) => {
            const Icon = strengthIcons[index];
            return (
              <article className={styles.item} key={title}>
                <div className={styles.icon}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

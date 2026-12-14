import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Skills.module.css";

export default function Skills() {
  const { profile, copy } = useI18n();

  return (
    <section className="section container" id="tecnologias">
      <SectionTitle
        eyebrow={copy.skills.eyebrow}
        title={copy.skills.title}
        description={copy.skills.description}
      />
      <div className={styles.grid}>
        {profile.skills.map((skill) => (
          <div className={styles.card} key={skill.name}>
            <span className={styles.symbol}>{skill.name.slice(0, 2).toUpperCase()}</span>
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

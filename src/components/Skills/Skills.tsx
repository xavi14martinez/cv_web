import { useI18n } from "../../i18n/useI18n";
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

      <div className={styles.groups}>
        {profile.skillGroups.map((group) => (
          <div className={styles.group} key={group.title}>
            <h3 className={styles.groupTitle}>{group.title}</h3>

            <div className={styles.grid}>
              {group.skills.map((skill) => (
                <div className={styles.card} key={skill}>
                  <span className={styles.symbol}>{skill.slice(0, 2).toUpperCase()}</span>

                  <strong>{skill}</strong>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

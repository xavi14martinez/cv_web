import {
  Boxes,
  GitPullRequest,
  GraduationCap,
  ListChecks,
  type LucideIcon,
} from "lucide-react";
import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./TechnicalLeadership.module.css";

const leadershipIcons: Record<string, LucideIcon> = {
  architecture: Boxes,
  "code-review": GitPullRequest,
  coordination: ListChecks,
  mentoring: GraduationCap,
};

export default function TechnicalLeadership() {
  const { profile, copy } = useI18n();

  return (
    <section className="section container" id="liderazgo-tecnico">
      <SectionTitle
        eyebrow={copy.leadership.eyebrow}
        title={copy.leadership.title}
        description={copy.leadership.description}
      />

      <div className={styles.grid}>
        {profile.leadership.map((item) => {
          const Icon = leadershipIcons[item.icon] ?? Boxes;

          return (
            <article className={styles.card} key={item.title}>
              <div className={styles.head}>
                <div className={styles.icon} aria-hidden="true">
                  <Icon size={20} />
                </div>
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

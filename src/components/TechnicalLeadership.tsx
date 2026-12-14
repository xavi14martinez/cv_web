import {
  Boxes,
  GitPullRequest,
  GraduationCap,
  ListChecks,
  type LucideIcon,
} from "lucide-react";
import { profile } from "../data/profile";
import SectionTitle from "./SectionTitle";

const leadershipIcons: Record<string, LucideIcon> = {
  architecture: Boxes,
  "code-review": GitPullRequest,
  coordination: ListChecks,
  mentoring: GraduationCap,
};

export default function TechnicalLeadership() {
  return (
    <section className="section container" id="liderazgo-tecnico">
      <SectionTitle
        eyebrow="03 / LIDERAZGO"
        title="Liderazgo técnico."
        description="Combino el desarrollo de software con la toma de decisiones técnicas, la coordinación de equipos y la mejora continua."
      />

      <div className="leadership-grid">
        {profile.leadership.map((item) => {
          const Icon = leadershipIcons[item.icon] ?? Boxes;

          return (
            <article className="leadership-card" key={item.title}>
              <div className="leadership-card__head">
                <div className="icon-box" aria-hidden="true">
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

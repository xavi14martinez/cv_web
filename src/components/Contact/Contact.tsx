import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { useI18n } from "../../i18n/LanguageProvider";
import SectionTitle from "../SectionTitle/SectionTitle";
import styles from "./Contact.module.css";

export default function Contact() {
  const { profile, copy } = useI18n();
  const emailIsPlaceholder = profile.email.includes("ejemplo.com");
  return (
    <section className={`section ${styles.section}`} id="contacto">
      <div className="container">
        <SectionTitle
          eyebrow={copy.contact.eyebrow}
          title={copy.contact.title}
          description={copy.contact.description}
        />
        <a className={styles.email} href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowUpRight size={22} />
        </a>
        {emailIsPlaceholder && <p className={styles.note}>{copy.contact.placeholder}</p>}
        <div className={styles.social}>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
          )}
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} /> Email
          </a>
        </div>
      </div>
    </section>
  );
}

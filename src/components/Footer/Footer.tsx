import { ArrowUp } from "lucide-react";
import { useI18n } from "../../i18n/LanguageProvider";
import styles from "./Footer.module.css";

export default function Footer() {
  const { profile, copy } = useI18n();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span>
          © {new Date().getFullYear()} {profile.name}. {copy.footer.madeWith}
        </span>
        <a href="#inicio">
          {copy.footer.backToTop} <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

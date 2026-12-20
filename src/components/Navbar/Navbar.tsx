import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useI18n } from "../../i18n/useI18n";
import { locales } from "../../i18n/locale";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, copy } = useI18n();

  return (
    <header className={styles.header}>
      <nav className={`${styles.nav} container`} aria-label={copy.nav.label}>
        <div className={styles.brandRow}>
          <a
            className={styles.brand}
            href="#inicio"
            aria-label="JM - Inicio"
            onClick={() => setOpen(false)}
          >
            <span className={styles.brandMark}>JM</span>
          </a>

          <div className={styles.langToggle} role="group" aria-label={copy.nav.language}>
            {locales.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={locale === code}
                onClick={() => setLocale(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <button
          className={styles.menuToggle}
          aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div className={`${styles.links} ${open ? styles.open : ""}`}>
          {copy.nav.links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}

          <a className={styles.contact} href="#contacto" onClick={() => setOpen(false)}>
            {copy.nav.contact} <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useI18n } from "../i18n/LanguageProvider";
import { locales } from "../i18n/locale";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, copy } = useI18n();

  return (
    <header className="site-header">
      <nav className="nav container" aria-label={copy.nav.label}>
        <div className="brand-row">
          <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
            JM<span></span>
          </a>
          <div className="lang-toggle" role="group" aria-label={copy.nav.language}>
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
          className="menu-toggle"
          aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {copy.nav.links.map(({ label, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contacto" onClick={() => setOpen(false)}>
            {copy.nav.contact} <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["Sobre mí", "#sobre-mi"],
  ["Experiencia", "#experiencia"],
  ["Liderazgo técnico", "#liderazgo-tecnico"],
  ["Tecnologías", "#tecnologias"],
  ["Formación", "#formacion"],
  ["Proyectos", "#proyectos"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Navegación principal">
        <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
          JM<span></span>
        </a>
        <button
          className="menu-toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contacto" onClick={() => setOpen(false)}>
            Contactar <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </header>
  );
}

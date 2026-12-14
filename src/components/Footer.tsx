import { ArrowUp } from "lucide-react";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name}. Hecho con React y TypeScript.
        </span>
        <a href="#inicio">
          Volver arriba <ArrowUp size={15} />
        </a>
      </div>
    </footer>
  );
}

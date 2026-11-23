import { Link } from "react-router-dom";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <Link to="/" className="brand">
        <span className="brand-mark">r</span> rumbo
        <span className="brand-dot">.</span>
      </Link>
      <span>Tu próximo viaje, mejor planificado.</span>
      <span>Hecho para descubrir · 2026</span>
    </footer>
  );
}

import { Link, NavLink } from "react-router-dom";

export default function SiteHeader() {
  return (
    <header className="topbar">
      <Link to="/" className="brand">
        <span className="brand-mark">r</span> rumbo
        <span className="brand-dot">.</span>
      </Link>
      <nav>
        <NavLink to="/destinos">Destinos</NavLink>
        <Link to="/#como-funciona">Cómo funciona</Link>
      </nav>
      <Link to="/mi-viaje" className="header-cta">
        Mi viaje <span>↗</span>
      </Link>
    </header>
  );
}

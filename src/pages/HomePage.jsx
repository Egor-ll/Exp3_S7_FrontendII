import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DestinationCard from "../components/destinations/DestinationCard.jsx";
import SearchPanel from "../components/search/SearchPanel.jsx";
import { img } from "../utils/formatters.js";
import { getDestinos } from "../services/destinosApi.js";

// Portada y carga inicial del catálogo REST.
export default function HomePage() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash === "#como-funciona") {
      window.requestAnimationFrame(() =>
        document
          .getElementById("como-funciona")
          ?.scrollIntoView({ behavior: "smooth" }),
      );
    }
  }, [location.hash]);
  const [destinos, setDestinos] = useState([]);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    getDestinos()
      .then((data) => {
        setDestinos(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-photo" />
          <div className="hero-overlay" />
          <div className="hero-inner">
            <div className="eyebrow">
              <span className="eyebrow-line" /> VIAJAR SE SIENTE DISTINTO{" "}
              <span className="eyebrow-line" />
            </div>
            <h1>
              El mundo es grande.
              <br />
              <em>Tu viaje empieza aquí.</em>
            </h1>
            <p>
              Encuentra ese lugar que no puedes dejar de pensar.
              <br className="desktop-break" /> Nosotros hacemos que llegar sea
              fácil.
            </p>
            <div className="hero-social">
              <div className="avatar-stack">
                <span>V</span>
                <span>M</span>
                <span>A</span>
                <span>+</span>
              </div>
              <span>
                <strong>2.400+</strong> viajeros ya encontraron su rumbo
              </span>
            </div>
          </div>
          <div className="hero-note">
            <span>01 / 03</span>
            <span className="note-divider" />
            <span>Inspírate · Elige · Viaja</span>
          </div>
          <div className="hero-scroll">
            SCROLL PARA DESCUBRIR <span>↓</span>
          </div>
        </section>
        <div className="search-wrap">
          <SearchPanel destinos={destinos} />
        </div>
        <section className="section destinations-section">
          <div className="section-heading">
            <div>
              <span className="kicker">LUGARES QUE ENAMORAN</span>
              <h2>
                ¿Ya tienes un lugar <em>en mente?</em>
              </h2>
            </div>
            <Link className="text-link" to="/destinos">
              Ver todos los destinos <span>↗</span>
            </Link>
          </div>
          {status === "loading" && (
            <div className="loading-line">Descubriendo destinos…</div>
          )}
          {status === "error" && (
            <div className="error-banner">
              No pudimos cargar los destinos. Recarga la página para intentarlo
              otra vez.
            </div>
          )}
          {status === "ready" && (
            <div className="destination-grid">
              {destinos
                .filter((d) => d.popular)
                .slice(0, 4)
                .map((d, i) => (
                  <DestinationCard item={d} index={i} key={d.id} />
                ))}
            </div>
          )}
        </section>
        <section id="como-funciona" className="why-section">
          <div className="why-art">
            <img
              src={img("photo-1476514525535-07fb3b4ae5f1", 1100)}
              alt="Lago de montaña visto desde un viaje"
            />
            <div className="art-stamp">
              <span>✳</span>
              <small>
                VIAJA A TU
                <br />
                MANERA
              </small>
            </div>
          </div>
          <div className="why-copy">
            <span className="kicker">MENOS PESTAÑAS, MÁS HORIZONTE</span>
            <h2>
              Todo tu viaje.
              <br />
              <em>En un solo lugar.</em>
            </h2>
            <p>
              Comparamos opciones reales para que tú solo te preocupes de
              elegir. Vuelos y alojamientos que se adaptan a tu manera de
              viajar.
            </p>
            <div className="benefit">
              <span>01</span>
              <div>
                <strong>Elige con libertad</strong>
                <small>Explora destinos seleccionados para ti.</small>
              </div>
            </div>
            <div className="benefit">
              <span>02</span>
              <div>
                <strong>Compara sin complicaciones</strong>
                <small>Vuelos y hoteles, juntos y claros.</small>
              </div>
            </div>
            <Link className="dark-button" to="/destinos">
              Encuentra tu próximo viaje <span>↗</span>
            </Link>
          </div>
        </section>
        <section className="quote-section">
          <span className="quote-mark">“</span>
          <blockquote>
            No viajamos para escapar de la vida.
            <br />
            Viajamos para que la vida no se nos escape.
          </blockquote>
          <span className="quote-credit">— ROBIN YOUNG</span>
        </section>
      </main>
    </>
  );
}

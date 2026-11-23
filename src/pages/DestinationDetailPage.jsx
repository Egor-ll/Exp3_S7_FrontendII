import { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { Link, useParams, useSearchParams } from "react-router-dom";
import DetailCard from "../components/travel/DetailCard.jsx";
import { useTripSelection } from "../contexts/TripSelectionContext.jsx";
import { TRAVEL_OPTIONS } from "../services/travelQueries.js";
import { dateLabel, img, money } from "../utils/formatters.js";
import { getDestinoById } from "../services/destinosApi.js";

export default function DestinationDetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const { selection, selectOption } = useTripSelection();
  const [destino, setDestino] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const fechaIda = searchParams.get("ida") || "2026-12-05";
  const fechaVuelta = searchParams.get("vuelta") || "2026-12-12";
  const pasajeros = Number(searchParams.get("pasajeros") || 2);
  const { data, loading, error } = useQuery(TRAVEL_OPTIONS, {
    variables: { destinationId: id, fechaIda, fechaVuelta, pasajeros },
  });
  useEffect(() => {
    getDestinoById(id)
      .then((found) => {
        setDestino(found);
        setNotFound(!found);
      })
      .catch(() => setNotFound(true));
  }, [id]);
  if (notFound)
    return (
      <main className="page-main not-found">
        <h1>Este destino se perdió en el mapa.</h1>
        <Link className="dark-button" to="/destinos">
          Volver a destinos
        </Link>
      </main>
    );
  if (!destino)
    return (
      <main className="page-main">
        <div className="loading-line">Buscando tu destino…</div>
      </main>
    );
  const options = data?.travelOptions;
  return (
    <main className="detail-main">
      <div className="breadcrumbs">
        <Link to="/">Inicio</Link>
        <span>/</span>
        <Link to="/destinos">Destinos</Link>
        <span>/</span>
        {destino.ciudad}
      </div>
      <section className="detail-hero">
        <img
          src={img(destino.imagen, 1500)}
          alt={`${destino.ciudad}, ${destino.pais}`}
        />
        <div className="detail-hero-overlay" />
        <div className="detail-hero-copy">
          <span className="kicker">
            {destino.pais} · {destino.region}
          </span>
          <h1>
            {destino.ciudad}
            <span>, {destino.pais}</span>
          </h1>
          <div className="activity-tags">
            {destino.actividades.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        </div>
        <div className="detail-climate">
          ☀ {destino.clima}
          <small>Temperatura actual</small>
        </div>
      </section>
      <section className="trip-summary">
        <div>
          <span className="summary-icon">↗</span>
          <small>Ida</small>
          <strong>{fechaIda}</strong>
        </div>
        <span className="summary-arrow">⇄</span>
        <div>
          <span className="summary-icon">↙</span>
          <small>Vuelta</small>
          <strong>{fechaVuelta}</strong>
        </div>
        <span className="summary-separator" />
        <div>
          <span className="summary-icon">♙</span>
          <small>Viajeros</small>
          <strong>
            {pasajeros} {pasajeros === 1 ? "persona" : "personas"}
          </strong>
        </div>
        <Link className="edit-search" to="/">
          Editar búsqueda <span>↗</span>
        </Link>
      </section>
      {loading && (
        <div className="loading-line">Consultando vuelos y alojamientos…</div>
      )}
      {error && (
        <div className="error-banner">
          No pudimos consultar las opciones. Intenta nuevamente.
        </div>
      )}
      {options && (
        <div className="results-grid">
          <section className="results-column">
            <div className="results-title">
              <div>
                <span className="kicker">LLEGA A TU DESTINO</span>
                <h2>
                  Vuelos <span className="count">{options.vuelos.length}</span>
                </h2>
              </div>
              <span className="sort-label">Ordenados por recomendación ↓</span>
            </div>
            {options.vuelos.length ? (
              options.vuelos.map((v, i) => (
                <DetailCard key={v.id}>
                  <div className="flight-top">
                    <div className="airline-icon">
                      {v.aerolinea.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <strong>{v.aerolinea}</strong>
                      <small>
                        {v.escalas} · {v.duracion} · {dateLabel(v.fechaSalida)}–
                        {dateLabel(v.fechaRegreso)}
                      </small>
                    </div>
                    <span className="recommended">
                      {i === 0 ? "MEJOR OPCIÓN" : "BUEN PRECIO"}
                    </span>
                  </div>
                  <div className="flight-route">
                    <div>
                      <strong>{v.salida}</strong>
                      <small>SCL · Santiago</small>
                    </div>
                    <span className="route-line">
                      <i>✈</i>
                    </span>
                    <div>
                      <strong>{v.llegada}</strong>
                      <small>
                        {destino.id.slice(0, 3).toUpperCase()} ·{" "}
                        {destino.ciudad}
                      </small>
                    </div>
                    <div className="price-block">
                      <strong>{money(v.precio)}</strong>
                      <small>por persona · ida y vuelta</small>
                    </div>
                  </div>
                  <div className="card-bottom">
                    <span>
                      {v.disponible
                        ? v.asientosDisponibles +
                          " cupos disponibles · Incluye equipaje de mano"
                        : "Sin cupos disponibles"}
                    </span>
                    <button
                      type="button"
                      aria-pressed={selection.flight?.id === v.id}
                      disabled={!v.disponible}
                      className={
                        selection.flight?.id === v.id ? "is-selected" : ""
                      }
                      onClick={() =>
                        selectOption("flight", {
                          option: v,
                          destination: destino,
                          fechaIda,
                          fechaVuelta,
                          pasajeros,
                        })
                      }
                    >
                      {selection.flight?.id === v.id
                        ? "✓ Vuelo elegido"
                        : "Seleccionar vuelo"}{" "}
                      <span>↗</span>
                    </button>
                  </div>
                </DetailCard>
              ))
            ) : (
              <div className="empty-card">
                No encontramos vuelos para estas fechas.
              </div>
            )}
          </section>
          <section className="results-column">
            <div className="results-title">
              <div>
                <span className="kicker">DESCANSA A TU MANERA</span>
                <h2>
                  Hoteles{" "}
                  <span className="count">{options.hoteles.length}</span>
                </h2>
              </div>
              <span className="sort-label">Mejor valorados ↓</span>
            </div>
            {options.hoteles.length ? (
              options.hoteles.map((h) => (
                <DetailCard key={h.id} className="hotel-card">
                  <div
                    className="hotel-image"
                    style={{
                      backgroundImage: `url(${img(destino.imagen, 500)})`,
                    }}
                  >
                    <span>★ {h.nota}</span>
                  </div>
                  <div className="hotel-details">
                    <div className="stars">
                      {"★".repeat(h.estrellas)}
                      <span>{"★".repeat(5 - h.estrellas)}</span>
                    </div>
                    <h3>{h.nombre}</h3>
                    <small>{h.categoria}</small>
                    <small className="availability">
                      {h.disponible
                        ? h.habitacionesDisponibles +
                          " habitaciones disponibles · " +
                          dateLabel(h.fechaCheckIn) +
                          "–" +
                          dateLabel(h.fechaCheckOut)
                        : "Sin disponibilidad"}
                    </small>
                    <div className="hotel-price">
                      <strong>{money(h.precio)}</strong>
                      <small>/ noche · habitación doble</small>
                    </div>
                    <button
                      type="button"
                      aria-pressed={selection.hotel?.id === h.id}
                      disabled={!h.disponible}
                      className={
                        selection.hotel?.id === h.id ? "is-selected" : ""
                      }
                      onClick={() =>
                        selectOption("hotel", {
                          option: h,
                          destination: destino,
                          fechaIda,
                          fechaVuelta,
                          pasajeros,
                        })
                      }
                    >
                      {selection.hotel?.id === h.id
                        ? "✓ Hotel elegido"
                        : "Elegir hotel"}{" "}
                      <span>↗</span>
                    </button>
                  </div>
                </DetailCard>
              ))
            ) : (
              <div className="empty-card">
                No encontramos alojamientos disponibles.
              </div>
            )}
          </section>
        </div>
      )}
      {selection.destination?.id === destino.id &&
        (selection.flight || selection.hotel) && (
          <div className="selection-continue">
            <div>
              <strong>Selección guardada</strong>
              <small>
                {selection.flight ? "Vuelo elegido" : "Elige un vuelo"} ·{" "}
                {selection.hotel ? "Hotel elegido" : "Elige un hotel"}
              </small>
            </div>
            <Link to="/mi-viaje">
              Ver mi viaje <span>↗</span>
            </Link>
          </div>
        )}
      <div className="mock-note">
        <span>ⓘ</span> Opciones de demostración · Datos simulados para fines
        académicos
      </div>
    </main>
  );
}

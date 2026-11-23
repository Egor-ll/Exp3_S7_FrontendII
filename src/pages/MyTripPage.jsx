import { Link } from "react-router-dom";
import { useTripSelection } from "../contexts/TripSelectionContext.jsx";
import { dateLabel, money } from "../utils/formatters.js";

function EmptyTrip() {
  return (
    <main className="page-main trip-page">
      <div className="breadcrumbs">
        <Link to="/">Inicio</Link>
        <span>/</span> Mi viaje
      </div>
      <section className="trip-empty">
        <span className="kicker">TU PRÓXIMA AVENTURA</span>
        <h1>
          Aún no has elegido
          <br />
          <em>tu viaje.</em>
        </h1>
        <p>
          Explora los destinos y guarda el vuelo y el alojamiento que más te
          gusten.
        </p>
        <Link className="dark-button" to="/destinos">
          Explorar destinos <span>↗</span>
        </Link>
      </section>
    </main>
  );
}

export default function MyTripPage() {
  const { selection, clearOption } = useTripSelection();
  const { destination, flight, hotel, fechaIda, fechaVuelta, pasajeros } =
    selection;
  if (!destination) return <EmptyTrip />;

  const nights = hotel?.noches ?? 0;
  const flightTotal = flight ? flight.precio * pasajeros : 0;
  const hotelTotal = hotel ? hotel.precio * nights : 0;
  const resultsUrl =
    "/destinos/" +
    destination.id +
    "?ida=" +
    encodeURIComponent(fechaIda) +
    "&vuelta=" +
    encodeURIComponent(fechaVuelta) +
    "&pasajeros=" +
    pasajeros;

  return (
    <main className="page-main trip-page">
      <div className="breadcrumbs">
        <Link to="/">Inicio</Link>
        <span>/</span>
        <Link to="/destinos">Destinos</Link>
        <span>/</span> Mi viaje
      </div>
      <div className="trip-page-heading">
        <div>
          <span className="kicker">TU SELECCIÓN</span>
          <h1>
            Tu viaje a <em>{destination.ciudad}</em>
          </h1>
          <p>
            {destination.pais} · {dateLabel(fechaIda)} —{" "}
            {dateLabel(fechaVuelta)} · {pasajeros}{" "}
            {pasajeros === 1 ? "viajero" : "viajeros"}
          </p>
        </div>
        <Link className="outline-link" to={resultsUrl}>
          Seguir explorando <span>↗</span>
        </Link>
      </div>
      <div className="selected-grid">
        <section className="selected-card">
          <div className="selected-card-head">
            <div>
              <span className="kicker">TRAYECTO DE IDA Y VUELTA</span>
              <h2>Tu vuelo</h2>
            </div>
            <span className="selection-icon">✈</span>
          </div>
          {flight ? (
            <>
              <div className="selected-provider">
                <span className="airline-icon">
                  {flight.aerolinea.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <strong>{flight.aerolinea}</strong>
                  <small>
                    {flight.escalas} · {flight.duracion}
                  </small>
                </div>
                <button
                  className="remove-selection"
                  onClick={() => clearOption("flight")}
                >
                  Quitar
                </button>
              </div>
              <div className="selected-route">
                <div>
                  <span>{dateLabel(flight.fechaSalida)}</span>
                  <strong>{flight.salida}</strong>
                  <small>SCL · Santiago</small>
                </div>
                <span className="route-line">
                  <i>✈</i>
                </span>
                <div>
                  <span>{dateLabel(flight.fechaRegreso)}</span>
                  <strong>{flight.llegada}</strong>
                  <small>{destination.ciudad} · destino</small>
                </div>
              </div>
              <div className="selected-facts">
                <div>
                  <small>Pasajeros</small>
                  <strong>{pasajeros}</strong>
                </div>
                <div>
                  <small>Asientos disponibles</small>
                  <strong>{flight.asientosDisponibles}</strong>
                </div>
                <div>
                  <small>Equipaje</small>
                  <strong>De mano incluido</strong>
                </div>
              </div>
              <div className="selected-price">
                <span>{money(flight.precio)} por persona</span>
                <strong>{money(flightTotal)}</strong>
                <small>
                  Total para {pasajeros}{" "}
                  {pasajeros === 1 ? "viajero" : "viajeros"}
                </small>
              </div>
            </>
          ) : (
            <div className="missing-choice">
              <p>Aún no has seleccionado un vuelo.</p>
              <Link to={resultsUrl}>Elegir vuelo ↗</Link>
            </div>
          )}
        </section>
        <section className="selected-card">
          <div className="selected-card-head">
            <div>
              <span className="kicker">ALOJAMIENTO EN DESTINO</span>
              <h2>Tu hotel</h2>
            </div>
            <span className="selection-icon">⌂</span>
          </div>
          {hotel ? (
            <>
              <div className="selected-provider">
                <div className="stars">
                  {"★".repeat(hotel.estrellas)}
                  <span>{"★".repeat(5 - hotel.estrellas)}</span>
                </div>
                <button
                  className="remove-selection"
                  onClick={() => clearOption("hotel")}
                >
                  Quitar
                </button>
              </div>
              <h3 className="selected-hotel-name">{hotel.nombre}</h3>
              <p className="selected-hotel-category">{hotel.categoria}</p>
              <div className="selected-dates">
                <div>
                  <small>Check-in</small>
                  <strong>{dateLabel(hotel.fechaCheckIn)}</strong>
                </div>
                <span>→</span>
                <div>
                  <small>Check-out</small>
                  <strong>{dateLabel(hotel.fechaCheckOut)}</strong>
                </div>
              </div>
              <div className="selected-facts">
                <div>
                  <small>Noches</small>
                  <strong>{hotel.noches}</strong>
                </div>
                <div>
                  <small>Habitaciones disponibles</small>
                  <strong>{hotel.habitacionesDisponibles}</strong>
                </div>
                <div>
                  <small>Evaluación</small>
                  <strong>★ {hotel.nota}</strong>
                </div>
              </div>
              <div className="selected-price">
                <span>{money(hotel.precio)} por noche</span>
                <strong>{money(hotelTotal)}</strong>
                <small>
                  Total estimado · {nights} {nights === 1 ? "noche" : "noches"}
                </small>
              </div>
            </>
          ) : (
            <div className="missing-choice">
              <p>Aún no has seleccionado un hotel.</p>
              <Link to={resultsUrl}>Elegir hotel ↗</Link>
            </div>
          )}
        </section>
      </div>
      <section className="trip-total">
        <div>
          <span className="kicker">RESUMEN DEL VIAJE</span>
          <h2>
            {flight && hotel
              ? "Tu selección está lista"
              : "Completa tu selección"}
          </h2>
          <p>
            {flight && hotel
              ? "Revisa los detalles antes de continuar."
              : "Elige " +
                (!flight && !hotel
                  ? "un vuelo y un hotel"
                  : !flight
                    ? "un vuelo"
                    : "un hotel") +
                " para completar el viaje."}
          </p>
        </div>
        <div className="total-amount">
          <small>Estimado total</small>
          <strong>{money(flightTotal + hotelTotal)}</strong>
          <span>Vuelo + alojamiento · CLP</span>
        </div>
      </section>
      <div className="trip-page-actions">
        <Link className="text-link" to={resultsUrl}>
          ← Volver a opciones
        </Link>
        {flight && hotel && (
          <button className="dark-button" onClick={() => window.print()}>
            Imprimir resumen <span>↗</span>
          </button>
        )}
      </div>
      <p className="mock-note">
        <span>ⓘ</span> Precios y disponibilidad simulados para fines académicos.
        La selección no es una reserva.
      </p>
    </main>
  );
}

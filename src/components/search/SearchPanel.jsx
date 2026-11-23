import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchPanel({ destinos, initialDestination = "" }) {
  const navigate = useNavigate();
  const [destination, setDestination] = useState(initialDestination);
  const [ida, setIda] = useState("2026-12-05");
  const [vuelta, setVuelta] = useState("2026-12-12");
  const [pasajeros, setPasajeros] = useState("2");
  function submit(e) {
    e.preventDefault();
    if (!destination) return;
    navigate(
      `/destinos/${destination}?ida=${ida}&vuelta=${vuelta}&pasajeros=${pasajeros}`,
    );
  }
  return (
    <form className="search-panel" onSubmit={submit}>
      <label className="search-field">
        <span className="field-icon">⌖</span>
        <span>
          <small>¿A dónde quieres ir?</small>
          <select
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          >
            <option value="">Elige un destino</option>
            {destinos.map((d) => (
              <option key={d.id} value={d.id}>
                {d.ciudad}, {d.pais}
              </option>
            ))}
          </select>
        </span>
      </label>
      <label className="search-field">
        <span className="field-icon">↗</span>
        <span>
          <small>Ida</small>
          <input
            type="date"
            value={ida}
            onChange={(e) => setIda(e.target.value)}
          />
        </span>
      </label>
      <label className="search-field">
        <span className="field-icon">↙</span>
        <span>
          <small>Vuelta</small>
          <input
            type="date"
            value={vuelta}
            min={ida}
            onChange={(e) => setVuelta(e.target.value)}
          />
        </span>
      </label>
      <label className="search-field passengers">
        <span className="field-icon">♙</span>
        <span>
          <small>Pasajeros</small>
          <select
            value={pasajeros}
            onChange={(e) => setPasajeros(e.target.value)}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "viajero" : "viajeros"}
              </option>
            ))}
          </select>
        </span>
      </label>
      <button
        className="search-button"
        type="submit"
        aria-label="Buscar viajes"
      >
        ⌕
      </button>
    </form>
  );
}

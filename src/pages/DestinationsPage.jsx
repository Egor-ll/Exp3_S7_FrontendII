import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DestinationCard from "../components/destinations/DestinationCard.jsx";
import { getDestinos } from "../services/destinosApi.js";

export default function DestinationsPage() {
  const [destinos, setDestinos] = useState([]);
  const [region, setRegion] = useState("Todos");
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    getDestinos(region)
      .then((data) => {
        setDestinos(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [region]);
  return (
    <main className="page-main">
      <div className="page-heading">
        <div className="breadcrumbs">
          <Link to="/">Inicio</Link>
          <span>/</span> Destinos
        </div>
        <span className="kicker">ELIGE TU PRÓXIMA HISTORIA</span>
        <h1>
          Hay un lugar <em>para ti.</em>
        </h1>
        <p>De escapadas espontáneas a viajes que llevas años soñando.</p>
      </div>
      <div className="filter-row">
        <span>{destinos.length} destinos para descubrir</span>
        <div className="filter-pills">
          {["Todos", "Sudamérica", "Centroamérica", "Europa"].map((r) => (
            <button
              className={region === r ? "active" : ""}
              key={r}
              onClick={() => {
                setStatus("loading");
                setRegion(r);
              }}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      {status === "loading" && (
        <div className="loading-line">Cargando destinos…</div>
      )}
      {status === "error" && (
        <div className="error-banner">
          No fue posible conectar con el servicio de destinos.
        </div>
      )}
      {status === "ready" && (
        <div className="all-destinations">
          {destinos.map((d, i) => (
            <DestinationCard item={d} index={i} key={d.id} />
          ))}
        </div>
      )}
    </main>
  );
}

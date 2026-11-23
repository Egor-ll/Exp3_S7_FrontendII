import { Link } from "react-router-dom";
import { img } from "../../utils/formatters.js";

export default function DestinationCard({ item, index = 0 }) {
  return (
    <Link
      to={`/destinos/${item.id}`}
      className={`destination-card ${index === 0 ? "featured" : ""}`}
    >
      <img
        src={img(item.imagen, 900)}
        alt={`${item.ciudad}, ${item.pais}`}
        loading="lazy"
      />
      <span className="card-shade" />
      {item.popular && <span className="popular-tag">★ Favorito</span>}
      <span className="weather">☀ {item.clima}</span>
      <span className="destination-copy">
        <span>
          {item.pais} · {item.region}
        </span>
        <strong>{item.ciudad}</strong>
        <span className="card-activities">
          {item.actividades.slice(0, 2).join(" · ")}
        </span>
      </span>
      <span className="card-arrow">↗</span>
    </Link>
  );
}

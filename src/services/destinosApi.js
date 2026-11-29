import { appBaseUrl } from "../utils/appConfig.js";

// Acceso a destinos por la API REST simulada.
export async function getDestinos(region) {
  const url = new URL(
    appBaseUrl + "api/destinos",
    window.location.origin,
  );
  if (region && region !== "Todos") url.searchParams.set("region", region);

  const response = await fetch(url);
  if (!response.ok) throw new Error("No se pudieron cargar los destinos.");
  return response.json();
}

export async function getDestinoById(id) {
  const destinos = await getDestinos();
  return destinos.find((destino) => destino.id === id) ?? null;
}

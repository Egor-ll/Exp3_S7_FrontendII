import { fireEvent, screen, waitFor } from "@testing-library/react";
import { renderApp } from "../test/renderApp.jsx";

describe("flujo de planificación del viaje", () => {
  test("carga destinos, consulta GraphQL y guarda vuelo y hotel en el resumen", async () => {
    renderApp("/destinos/santiago?ida=2026-12-05&vuelta=2026-12-12&pasajeros=2");

    expect(await screen.findByRole("heading", { level: 1, name: /Santiago/i })).toBeInTheDocument();
    expect(await screen.findAllByRole("button", { name: /Seleccionar vuelo/i })).toHaveLength(2);
    expect(screen.getAllByRole("button", { name: /Elegir hotel/i })).toHaveLength(2);

    fireEvent.click(screen.getAllByRole("button", { name: /Seleccionar vuelo/i })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: /Elegir hotel/i })[0]);
    fireEvent.click(screen.getByRole("link", { name: /Ver mi viaje/i }));

    expect(await screen.findByRole("heading", { name: /Tu viaje a Santiago/i })).toBeInTheDocument();
    expect(screen.getByText("LATAM Airlines")).toBeInTheDocument();
    expect(screen.getByText("Hotel Magnolia")).toBeInTheDocument();
    expect(screen.getByText(/953\.980/)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "Quitar" })[0]);
    await waitFor(() => expect(screen.getByText(/Aún no has seleccionado un vuelo/i)).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Quitar" }));
    expect(screen.getByText(/Aún no has seleccionado un hotel/i)).toBeInTheDocument();
  });

  test("loads the home page and its popular destinations from the REST mock", async () => {
    renderApp("/");
    expect(screen.getByRole("heading", { name: /Tu viaje empieza aquí/i })).toBeInTheDocument();
    expect(await screen.findByRole("link", { name: /Buenos Aires/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Buscar viajes" })).toBeInTheDocument();
  });

  test("shows the empty state for a new trip and the not-found route", async () => {
    const { unmount } = renderApp("/mi-viaje");
    expect(screen.getByRole("heading", { name: /Aún no has elegido/i })).toBeInTheDocument();
    unmount();
    renderApp("/ruta-desconocida");
    expect(screen.getByRole("heading", { name: /Página no encontrada/i })).toBeInTheDocument();
  });
});

import { http, HttpResponse } from "msw";
import { server } from "../test/server.js";
import { getDestinoById, getDestinos } from "./destinosApi.js";

describe("destinosApi con respuestas MSW", () => {
  test("obtiene todos los destinos desde REST", async () => {
    const destinos = await getDestinos();
    expect(destinos.length).toBeGreaterThan(0);
    expect(destinos[0]).toEqual(expect.objectContaining({ id: "santiago" }));
  });

  test("envía el filtro de región y obtiene el destino por id", async () => {
    const destinos = await getDestinos("Europa");
    expect(destinos.every((destino) => destino.region === "Europa")).toBe(true);
    await expect(getDestinoById("santiago")).resolves.toEqual(
      expect.objectContaining({ ciudad: "Santiago" }),
    );
    await expect(getDestinoById("inexistente")).resolves.toBeNull();
  });

  test("propaga errores HTTP del servicio", async () => {
    server.use(
      http.get("http://localhost/api/destinos", () =>
        new HttpResponse(null, { status: 503 }),
      ),
    );
    await expect(getDestinos()).rejects.toThrow(
      "No se pudieron cargar los destinos.",
    );
  });
});

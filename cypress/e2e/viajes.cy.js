describe("Rumbo · flujos de viaje", () => {
  const basePath = Cypress.expose("basePath") || "";
  const visitar = (ruta = "/") => cy.visit(`${basePath}${ruta}`);

  it("explora destinos y filtra por región", () => {
    visitar();
    cy.contains("a", "Ver todos los destinos").click();
    cy.contains("Hay un lugar").should("be.visible");
    cy.contains("button", "Europa").click();
    cy.contains("a", "Madrid").should("be.visible");
    cy.contains("a", "Santiago").should("not.exist");
  });

  it("busca un destino con fechas y pasajeros elegidos", () => {
    visitar();
    cy.get("select").first().select("buenos-aires");
    cy.get('input[type="date"]').eq(0).clear().type("2026-12-10");
    cy.get('input[type="date"]')
      .eq(1)
      .clear()
      .type("2026-12-15");
    cy.get("select").eq(1).select("3");
    cy.get('button[aria-label="Buscar viajes"]').click();

    cy.location("pathname").should("eq", `${basePath}/destinos/buenos-aires`);
    cy.location("search").should(
      "eq",
      "?ida=2026-12-10&vuelta=2026-12-15&pasajeros=3",
    );
    cy.contains("h1", "Buenos Aires").should("be.visible");
    cy.contains("JetSMART").should("be.visible");
    cy.contains("Palo Santo Hotel").should("be.visible");
  });

  it("elige un vuelo y un hotel y revisa el total del viaje", () => {
    visitar("/destinos/rio?ida=2026-12-05&vuelta=2026-12-12&pasajeros=2");
    cy.contains("h1", "Río de Janeiro").should("be.visible");
    cy.contains("button", "Seleccionar vuelo").first().click();
    cy.contains("button", "Elegir hotel").first().click();
    cy.contains("a", "Ver mi viaje").click();

    cy.contains("h1", "Tu viaje a Río de Janeiro").should("be.visible");
    cy.contains("LATAM Airlines").should("be.visible");
    cy.contains("Arena Ipanema Hotel").should("be.visible");
    cy.contains("Estimado total").should("be.visible");
  });

  it("permite quitar una opción desde el resumen del viaje", () => {
    visitar("/destinos/santiago?ida=2026-12-05&vuelta=2026-12-12&pasajeros=2");
    cy.contains("button", "Seleccionar vuelo").first().click();
    cy.contains("button", "Elegir hotel").first().click();
    cy.contains("a", "Ver mi viaje").click();

    cy.contains("h1", "Tu viaje a Santiago").should("be.visible");
    cy.contains("LATAM Airlines").should("be.visible");
    cy.contains("Hotel Magnolia").should("be.visible");
    cy.contains("button", "Quitar").first().click();
    cy.contains("Aún no has seleccionado un vuelo.").should("be.visible");
    cy.contains("Hotel Magnolia").should("be.visible");
  });
});

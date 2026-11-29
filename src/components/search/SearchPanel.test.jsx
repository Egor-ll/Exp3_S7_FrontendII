import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import SearchPanel from "./SearchPanel.jsx";

function CurrentLocation() {
  return <output>{useLocation().pathname + useLocation().search}</output>;
}

describe("SearchPanel", () => {
  test("navigates with the selected destination, dates and passenger count", () => {
    render(
      <MemoryRouter>
        <Routes>
          <Route path="*" element={<><SearchPanel destinos={[{ id: "roma", ciudad: "Roma", pais: "Italia" }]} /><CurrentLocation /></>} />
        </Routes>
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByRole("combobox", { name: /¿A dónde/i }), {
      target: { value: "roma" },
    });
    fireEvent.change(screen.getByLabelText(/Ida/), {
      target: { value: "2026-12-10" },
    });
    fireEvent.change(screen.getByLabelText(/Vuelta/), {
      target: { value: "2026-12-15" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: /Pasajeros/i }), {
      target: { value: "3" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Buscar viajes" }));
    expect(screen.getByRole("status")).toHaveTextContent(
      "/destinos/roma?ida=2026-12-10&vuelta=2026-12-15&pasajeros=3",
    );
  });
});

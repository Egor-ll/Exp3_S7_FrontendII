import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { http, HttpResponse } from "msw";
import { server } from "../test/server.js";
import DestinationsPage from "./DestinationsPage.jsx";

describe("DestinationsPage", () => {
  test("loads destinations and filters them by region through MSW", async () => {
    render(<MemoryRouter><DestinationsPage /></MemoryRouter>);
    expect(await screen.findByRole("link", { name: /Santiago/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Europa" }));
    expect(await screen.findByRole("link", { name: /Madrid/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Santiago/i })).not.toBeInTheDocument();
  });

  test("shows a useful message when the REST endpoint fails", async () => {
    server.use(
      http.get("http://localhost/api/destinos", () =>
        new HttpResponse(null, { status: 500 }),
      ),
    );
    render(<MemoryRouter><DestinationsPage /></MemoryRouter>);
    expect(await screen.findByText(/No fue posible conectar/i)).toBeInTheDocument();
  });
});

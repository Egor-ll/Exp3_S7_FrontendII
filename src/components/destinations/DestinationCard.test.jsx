import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { destinos } from "../../data/destinos.js";
import DestinationCard from "./DestinationCard.jsx";

describe("DestinationCard", () => {
  test("shows destination details, image text, favorite label and link", () => {
    render(
      <MemoryRouter>
        <DestinationCard item={destinos[1]} index={0} />
      </MemoryRouter>,
    );
    expect(screen.getByRole("link", { name: /Buenos Aires/i })).toHaveAttribute(
      "href",
      "/destinos/buenos-aires",
    );
    expect(screen.getByText("★ Favorito")).toBeInTheDocument();
    expect(screen.getByAltText("Buenos Aires, Argentina")).toBeInTheDocument();
  });

  test("omits the favorite badge for destinations that are not popular", () => {
    render(
      <MemoryRouter>
        <DestinationCard item={destinos[0]} index={1} />
      </MemoryRouter>,
    );
    expect(screen.queryByText("★ Favorito")).not.toBeInTheDocument();
    expect(screen.getByRole("link")).not.toHaveClass("featured");
  });
});

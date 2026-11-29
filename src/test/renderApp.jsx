import { ApolloProvider } from "@apollo/client";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { client } from "../services/graphql.js";
import App from "../App.jsx";

export function renderApp(initialEntry = "/") {
  client.cache.reset();
  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <App />
      </MemoryRouter>
    </ApolloProvider>,
  );
}

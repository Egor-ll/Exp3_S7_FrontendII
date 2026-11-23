import React from "react";
import { createRoot } from "react-dom/client";
import { ApolloProvider } from "@apollo/client";
import { BrowserRouter } from "react-router-dom";
import { client } from "./services/graphql.js";
import App from "./App.jsx";
import "./styles/global.css";

// Activa los mocks antes de montar la interfaz.
async function start() {
  const { worker } = await import("./mocks/browser.js");
  await worker.start({
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    onUnhandledRequest: "bypass",
  });
  createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <ApolloProvider client={client}>
        <BrowserRouter
          basename={
            import.meta.env.BASE_URL === "/"
              ? undefined
              : import.meta.env.BASE_URL.replace(/\/$/, "")
          }
        >
          <App />
        </BrowserRouter>
      </ApolloProvider>
    </React.StrictMode>,
  );
}

start();

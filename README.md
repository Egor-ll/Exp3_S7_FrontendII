# Rumbo - travel planning

Web application for the summative activity in Desarrollo Frontend II (PFY2202). Explore destinations and compare mock flight and hotel options when planning a trip.

## Technologies

- React and Vite
- React Router for page navigation
- Mock REST API with Mock Service Worker for destinations
- Mock GraphQL API with Apollo Client and Mock Service Worker for flights and hotels

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

The MSW service worker is included in `public/`. It intercepts `/api/destinos` and `/graphql` requests made by the browser. No separate API server is required.

## Project structure

```text
src/
  components/   Reusable interface components
  contexts/     Shared trip selection state
  data/         Destination catalog
  mocks/        REST and GraphQL mock handlers
  pages/        Home, destinations, details, and trip summary
  services/     REST access, Apollo client, and GraphQL queries
  styles/       Global and responsive styles
  utils/        Date, price, and image formatting
  App.jsx       Routes and main composition
  main.jsx      React, Apollo, and MSW initialization
```

## GitHub Pages

This project is prepared for the repository `Egor-ll/Exp2_S5_Frontend_II`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys the site when changes are pushed to the `main` branch. In the repository, open **Settings > Pages** and select **GitHub Actions** as the deployment source. After the workflow completes, use the published URL shown in the workflow deployment.

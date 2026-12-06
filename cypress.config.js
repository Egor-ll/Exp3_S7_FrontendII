import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://127.0.0.1:5173",
    env: {
      basePath:
        process.env.GITHUB_ACTIONS && process.env.GITHUB_REPOSITORY
          ? `/${process.env.GITHUB_REPOSITORY.split("/")[1]}`
          : "",
    },
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: false,
    video: false,
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const repositoryName = process.env.GITHUB_REPOSITORY?.split("/")[1];

export default defineConfig({
  plugins: [react()],
  base:
    process.env.GITHUB_ACTIONS && repositoryName ? `/${repositoryName}/` : "/",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("/node_modules/@apollo/client/")) return "apollo";
          if (id.includes("/node_modules/graphql/")) return "graphql";
          if (id.includes("/node_modules/msw/")) return "msw";
        },
      },
    },
  },
});

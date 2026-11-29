import "@testing-library/jest-dom";
import { server } from "./server.js";
import { dom } from "./environment.js";

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => {
  server.close();
  dom.window.close();
});

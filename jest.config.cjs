module.exports = {
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".jsx"],
  transform: {
    "^.+\\.[jt]sx?$": "babel-jest",
  },
  setupFilesAfterEnv: ["<rootDir>/src/test/setup.js"],
  setupFiles: ["<rootDir>/src/test/environment.js"],
  testRegex: ".*\\.test\\.[jt]sx?$",
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/browser.js",
    "!src/**/*.test.{js,jsx}",
    "!src/test/**",
  ],
  coverageThreshold: {
    global: { statements: 60, functions: 60, lines: 60 },
  },
  clearMocks: true,
  forceExit: true,
};

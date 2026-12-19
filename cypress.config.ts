import { defineConfig } from "cypress";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";

export default defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL ?? "http://localhost:8080",
    specPattern: "cypress/e2e/**/*.feature",
    supportFile: "cypress/support/e2e.ts",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    env: {
      // The app's public demo credentials, documented in its README.
      // Override with CYPRESS_ADMIN_USERNAME / CYPRESS_ADMIN_PASSWORD.
      ADMIN_USERNAME: "admin",
      ADMIN_PASSWORD: "password",
    },
    async setupNodeEvents(on, config) {
      // Registers the Cucumber plugin (tags, reports) before the bundler.
      await addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({ plugins: [createEsbuildPlugin(config)] }),
      );
      return config;
    },
  },
});

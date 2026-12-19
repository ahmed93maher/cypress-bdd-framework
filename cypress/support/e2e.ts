// Loaded before every spec. Global hooks and custom commands go here.

/**
 * Known application errors that must not fail the suite.
 *
 * Cypress fails a test on any uncaught error from the app, which is the right
 * default. Each entry here is a specific, understood app bug: matched by its exact
 * signature, with the reason it is tolerated. Never ignore errors wholesale
 * (`return false` for everything): that hides the next real crash too.
 */
const KNOWN_APP_ERRORS: { pattern: RegExp; reason: string }[] = [
  {
    // React hydration mismatch: the server-rendered HTML differs from the first
    // client render. React recovers by re-rendering on the client, so the page
    // works, but production builds still throw it as an uncaught error.
    pattern: /Minified React error #418/,
    reason: "App bug: React hydration mismatch (recoverable)",
  },
];

Cypress.on("uncaught:exception", (error) => {
  const known = KNOWN_APP_ERRORS.find(({ pattern }) => pattern.test(error.message));
  if (known) {
    Cypress.log({ name: "known app error", message: known.reason });
    return false;
  }
  return true;
});

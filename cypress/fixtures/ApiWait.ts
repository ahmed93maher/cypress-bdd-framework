import type { RouteMatcherOptions } from "cypress/types/net-stubbing";

/**
 * The model for one API call a page waits for: what to intercept, and how
 * long to wait.
 *
 * A page creates its own object from it, above the class, and hands it to
 * the decorator on the method that triggers the call (decorators.ts):
 *
 *   const loginRequest: ApiWait = { method: "POST", url: "/ui-api/auth/login" };
 *
 *   @waitForRequest(loginRequest)
 *   signIn(...) { ... }
 *
 * The object sits outside the class because a decorator is evaluated while
 * the class is being defined, before any instance (or `this`) exists.
 *
 * Any option cy.intercept accepts works (method, url, query, headers,
 * times ...). `times` defaults to 1: the intercept catches one request, so a
 * method that runs twice waits for its own request each time. The wait itself
 * uses Cypress's default timeouts.
 */
export interface ApiWait extends RouteMatcherOptions {
  method: string;
  url: NonNullable<RouteMatcherOptions["url"]>;
}

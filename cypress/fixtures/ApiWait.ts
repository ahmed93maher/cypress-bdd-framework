import type { RouteMatcherOptions } from "cypress/types/net-stubbing";

/**
 * One API call a page waits for: what to intercept, and how long to wait.
 *
 * Every page declares its waits in an `apiWaits` map, next to `selectors`:
 *
 *   readonly apiWaits = {
 *     login: { method: "POST", url: "/ui-api/auth/login" },
 *   };
 *
 * and a method opts in with `@waitForRequest("login")` (decorators.ts).
 *
 * Matching: any option cy.intercept accepts (method, url, query, headers,
 * times ...). `times` defaults to 1: the intercept catches one request, so a
 * method that runs twice waits for its own request each time.
 *
 * Waiting: `timeout`, `requestTimeout` and `responseTimeout` go to cy.wait,
 * for calls slower than Cypress's defaults.
 */
export interface ApiWait extends RouteMatcherOptions {
  method: string;
  url: NonNullable<RouteMatcherOptions["url"]>;
  /** Overall time limit for the wait (ms). */
  timeout?: number;
  /** Time for the request to go out (ms). */
  requestTimeout?: number;
  /** Time for the response to come back (ms). */
  responseTimeout?: number;
}

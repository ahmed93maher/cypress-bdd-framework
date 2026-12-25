import { Users } from "./users.data";

/** One call to the app's API. */
export interface ApiRequest {
  method: string;
  /** Path relative to baseUrl, e.g. "/ui-api/room". */
  url: string;
  body?: Cypress.RequestBody;
}

/**
 * The API side of the framework: the one class that calls the app's API
 * (cy.request), as BaseComponent is for the UI. Each module has its own API
 * class extending this one (e.g. rooms/api/rooms.api.ts), next to its pages.
 *
 * Every call signs in first, as the user held in Users, and sends the token
 * the app expects as a cookie. Signing in per call keeps it independent of
 * the browser session, so it also works in hooks that run after a scenario,
 * when Cypress has already cleared the browser's cookies.
 *
 * Returns the response body as a Cypress chainable, typed by the caller, so
 * API classes never touch Cypress themselves and steps read the result with
 * `.then`: `roomsApi.get().then(({ rooms }) => ...)`.
 */
export abstract class BaseApi {
  protected request<Body>(call: ApiRequest): Cypress.Chainable<NonNullable<Body>> {
    const users = Users.Instance;
    return cy
      .request({
        method: "POST",
        url: "/ui-api/auth/login",
        body: { username: users.username, password: users.password },
        log: false,
      })
      .then((login) =>
        cy
          .request<Body>({
            method: call.method,
            url: call.url,
            body: call.body,
            headers: { Cookie: `token=${login.body.token}` },
          })
          .its("body"),
      );
  }
}

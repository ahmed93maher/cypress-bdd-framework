import type { ApiWait } from "./api-wait.model";

/**
 * Decorators for page-object methods: behaviour a method opts into with one
 * line above it, instead of every page repeating it inline.
 */

/**
 * Wait for the API call a page method triggers, instead of a fixed delay.
 *
 * Takes an ApiWait object defined in the page file:
 *
 *   const loginRequest: ApiWait = { method: "POST", url: "/ui-api/auth/login" };
 *
 *   @waitForRequest(loginRequest)
 *   signIn(username: string, password: string): void { ... }
 *
 * The intercept is set up before the method runs and waited on after its
 * actions are queued. `times` defaults to 1.
 */
export function waitForRequest(wait: ApiWait) {
  return function <This, Args extends unknown[], Return>(
    original: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
  ) {
    const alias = `${String(context.name)}-${wait.method}`;
    return function (this: This, ...args: Args): Return {
      cy.intercept({ times: 1, ...wait }).as(alias);
      const result = original.apply(this, args);
      cy.wait(`@${alias}`);
      return result;
    };
  };
}

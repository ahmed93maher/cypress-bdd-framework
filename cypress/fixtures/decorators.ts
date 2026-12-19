/**
 * Decorators for page-object methods: behaviour a method opts into with one
 * line above it, instead of every page repeating it inline.
 */

/**
 * Wait for the request a page method triggers, instead of a fixed delay.
 *
 * Intercepts `method url` before the method runs, then waits for that request
 * to finish once the method's actions have been queued:
 *
 *   @waitForRequest("POST", "/ui-api/auth/login")
 *   signIn(username: string, password: string): void { ... }
 *
 * `url` is matched the way cy.intercept matches it (exact path, glob or
 * RegExp).
 */
export function waitForRequest(method: string, url: string | RegExp) {
  return function <This, Args extends unknown[], Return>(
    original: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
  ) {
    const alias = `${String(context.name)}-${method}`;
    return function (this: This, ...args: Args): Return {
      cy.intercept(method, url).as(alias);
      const result = original.apply(this, args);
      cy.wait(`@${alias}`);
      return result;
    };
  };
}

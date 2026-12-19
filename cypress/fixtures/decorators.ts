import type { ApiWait } from "./ApiWait";

/**
 * Decorators for page-object methods: behaviour a method opts into with one
 * line above it, instead of every page repeating it inline.
 */

/**
 * Wait for the API call a page method triggers, instead of a fixed delay.
 *
 * `name` is a key of the page's `apiWaits` map (see ApiWait.ts), which holds
 * what to intercept and how long to wait:
 *
 *   readonly apiWaits = {
 *     login: { method: "POST", url: "/ui-api/auth/login" },
 *   };
 *
 *   @waitForRequest("login")
 *   signIn(username: string, password: string): void { ... }
 *
 * The intercept is set up before the method runs and waited on after its
 * actions are queued. A name the page's `apiWaits` doesn't declare is a
 * compile error on the decorator line.
 */
export function waitForRequest<Name extends string>(name: Name) {
  return function <
    This extends { readonly apiWaits: Record<Name, ApiWait> },
    Args extends unknown[],
    Return,
  >(
    original: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
  ) {
    const alias = `${String(context.name)}-${name}`;
    return function (this: This, ...args: Args): Return {
      const { timeout, requestTimeout, responseTimeout, ...match } = this.apiWaits[name];
      cy.intercept({ times: 1, ...match }).as(alias);
      const result = original.apply(this, args);
      cy.wait(`@${alias}`, definedOnly({ timeout, requestTimeout, responseTimeout }));
      return result;
    };
  };
}

/** Drop unset options, so they fall back to Cypress's defaults. */
function definedOnly<T extends object>(options: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(options).filter(([, value]) => value !== undefined),
  ) as Partial<T>;
}

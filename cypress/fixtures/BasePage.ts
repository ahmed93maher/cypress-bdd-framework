import type { Actionable, Expected, Verifiable } from "./contracts";

/**
 * What every page shares: where it lives, its selectors, and every way a page
 * touches the browser.
 *
 * The contract, followed by every page:
 *   1. Declare all selectors in one `selectors` map: name -> selector string,
 *      matched by attribute or structure, never by visible text.
 *   2. Act and check only through the methods below (`this.type`,
 *      `this.click`, `this.assert`). Pages contain no Cypress commands: how to
 *      find, clear, type, click and check lives here, once.
 *   3. Those methods are the contracts in contracts.ts: `Actionable` (visit,
 *      type, click) and `Verifiable` (assert). BasePage implements them, so
 *      they are public: page methods like signIn() are what steps should call,
 *      by convention.
 *
 * Every method takes a selector *name*, typed as `keyof this["selectors"]`:
 * the keys of the page's own map. Pages write a plain object, and
 * `this.type("usrname", ...)` is still a compile error, not a failure halfway
 * through a run.
 *
 * No "page is ready" step of its own: cy.visit() waits for the page to load,
 * and every action and assertion retries until its element is there.
 *
 * Kept deliberately shallow. Pages extend this one class and nothing else;
 * UI shared between pages becomes a component, not a deeper subclass.
 */
export abstract class BasePage implements Actionable, Verifiable {
  /** Path relative to baseUrl, e.g. "/admin". */
  protected abstract readonly path: string;

  /**
   * Every element this page object uses: name -> selector string.
   * Public (read-only) only so TypeScript can read its keys for the methods
   * below; steps still act through page methods, never on selectors.
   */
  abstract readonly selectors: Record<string, string>;

  // ---- Commands: the Actionable contract (contracts.ts) ----

  visit(): void {
    cy.visit(this.path);
  }

  /**
   * Replace the field's value: find it, clear it, type into it. If the app
   * renders the field as a password input, the value is kept out of the Cypress
   * log (and so out of screenshots, videos and CI reports).
   */
  type(name: keyof this["selectors"] & string, value: string): void {
    this.getElement(name)
      .invoke({ log: false }, "attr", "type")
      .then((inputType) => {
        // Looked up again rather than reusing the element: the page may have
        // re-rendered it in the meantime.
        this.getElement(name).clear().type(value, { log: inputType !== "password" });
      });
  }

  click(name: keyof this["selectors"] & string): void {
    this.getElement(name).click();
  }

  // ---- Checks: the Verifiable contract (contracts.ts) ----

  /** Any `.should()` assertion on the named element, retried by Cypress. */
  assert(name: keyof this["selectors"] & string, assertion: string, ...expected: Expected): void {
    this.getElement(name).should(assertion, ...expected);
  }

  // ---- The one place an element is looked up ----

  /** Private: pages never chain Cypress commands onto an element. */
  private getElement(name: keyof this["selectors"] & string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.selectors[name]);
  }
}

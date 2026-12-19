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
 * Every method takes the selector itself, read from the page's map:
 * `this.click(this.selectors.logout)`. A misspelled name
 * (`this.selectors.logot`) is a compile error, not a failure halfway through
 * a run.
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

  /** Every element this page object uses: name -> selector string. */
  protected abstract readonly selectors: Record<string, string>;

  // ---- Commands: the Actionable contract (contracts.ts) ----

  visit(): void {
    cy.visit(this.path);
  }

  /** Replace the field's value: find it, clear it, type into it. */
  type(selector: string, value: string): void {
    this.getElement(selector).clear().type(value);
  }

  click(selector: string): void {
    this.getElement(selector).click();
  }

  // ---- Checks: the Verifiable contract (contracts.ts) ----

  /** Any `.should()` assertion on the named element, retried by Cypress. */
  assert(selector: string, assertion: string, ...expected: Expected): void {
    this.getElement(selector).should(assertion, ...expected);
  }

  // ---- The one place an element is looked up ----

  /** Private: pages never chain Cypress commands onto an element. */
  private getElement(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selector);
  }
}

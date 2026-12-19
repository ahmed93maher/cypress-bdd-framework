import type { Actionable, Expected, Readable, Verifiable } from "./contracts";

/**
 * Anything on screen with its own selectors: a whole page, or a piece of UI
 * used on many pages (a navbar, a form). The one class that touches elements
 * through Cypress.
 *
 * The rules, followed by every page and component:
 *   1. Declare all selectors in one `selectors` map: name -> selector string,
 *      matched by attribute or structure, never by visible text.
 *   2. Act and check only through the methods below (`this.type`,
 *      `this.click`, `this.select`, `this.assert`). Pages and components
 *      contain no Cypress commands: how to find, clear, type, click and check
 *      lives here, once.
 *   3. Those methods are the `Actionable` and `Verifiable` contracts in
 *      contracts.ts, so they are public: page methods like signIn() are what
 *      steps should call, by convention.
 *
 * Every method takes the selector itself, read from the class's map:
 * `this.click(this.selectors.logout)`. A misspelled name
 * (`this.selectors.logot`) is a compile error, not a failure halfway through
 * a run.
 *
 * No "ready" step of its own: every action and assertion retries until its
 * element is there.
 */
export abstract class BaseComponent implements Actionable, Verifiable, Readable {
  /** Every element this class uses: name -> selector string. */
  protected abstract readonly selectors: Record<string, string>;

  // ---- Commands: the Actionable contract (contracts.ts) ----

  /** Replace the field's value: find it, clear it, type into it. Empty: just clear. */
  type(selector: string, value: string): void {
    const field = this.getElement(selector).clear();
    if (value !== "") field.type(value);
  }

  click(selector: string): void {
    this.getElement(selector).click();
  }

  select(selector: string, option: string): void {
    this.getElement(selector).select(option);
  }

  // ---- Checks: the Verifiable contract (contracts.ts) ----

  /** Any `.should()` assertion on the element, retried by Cypress. */
  assert(selector: string, assertion: string, ...expected: Expected): void {
    this.getElement(selector).should(assertion, ...expected);
  }

  // ---- Reads: the Readable contract (contracts.ts) ----

  /** Read an attribute of the element and pass it to `use`. */
  read(selector: string, attribute: string, use: (value: string) => void): void {
    this.getElement(selector)
      .invoke("attr", attribute)
      .then((value) => use(String(value)));
  }

  // ---- The one place an element is looked up ----

  /** Private: pages and components never chain Cypress onto an element. */
  private getElement(selector: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(selector);
  }
}

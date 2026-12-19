/** Options for typing into a field. */
export interface TypeOptions {
  /** Keep the value out of the Cypress command log (passwords, tokens). */
  secret?: boolean;
}

/**
 * What every page shares: where it lives, its selectors, how to know it has
 * loaded, and every way a page touches the browser.
 *
 * The contract, followed by every page:
 *   1. Declare all selectors in one `selectors` map: name -> selector string,
 *      matched by attribute or structure, never by visible text.
 *   2. Act and assert only through the methods below (`this.type`,
 *      `this.click`, `this.assertText` ...). Pages contain no Cypress commands:
 *      how to find, clear, type, click and wait lives here, once.
 *   3. Name the element that proves the page is usable in `readyElement`.
 *
 * Every method takes a selector *name*, typed as `keyof this["selectors"]`:
 * the keys of the page's own map. Pages write a plain object, and
 * `this.type("usrname", ...)` is still a compile error, not a failure halfway
 * through a run.
 *
 * Kept deliberately shallow. Pages extend this one class and nothing else;
 * UI shared between pages becomes a component, not a deeper subclass.
 */
export abstract class BasePage {
  /** Path relative to baseUrl, e.g. "/admin". */
  protected abstract readonly path: string;

  /**
   * Every element this page object uses: name -> selector string.
   * Public (read-only) only so TypeScript can read its keys for the methods
   * below; steps still act through page methods, never on selectors.
   */
  abstract readonly selectors: Record<string, string>;

  /** The selector name that only matches once the page is usable. */
  protected abstract readonly readyElement: keyof this["selectors"] & string;

  // ---- Navigation and page state (public: steps call these) ----

  visit(): this {
    cy.visit(this.path);
    return this.waitUntilReady();
  }

  waitUntilReady(): this {
    return this.assertVisible(this.readyElement);
  }

  assertOnPage(): this {
    cy.location("pathname").should("eq", this.path);
    return this.waitUntilReady();
  }

  // ---- Actions (protected: pages build their methods from these) ----

  /** Replace the field's value: find it, clear it, type into it. */
  protected type(name: keyof this["selectors"] & string, value: string, options: TypeOptions = {}): this {
    this.element(name).clear().type(value, { log: !options.secret });
    return this;
  }

  protected click(name: keyof this["selectors"] & string): this {
    this.element(name).click();
    return this;
  }

  /**
   * Run `action` and wait for the request it triggers to finish, instead of
   * waiting a fixed time. `url` is matched as Cypress's cy.intercept does.
   */
  protected waitForRequest(method: string, url: string, action: () => void): this {
    const alias = `request-${method}-${url}`;
    cy.intercept(method, url).as(alias);
    action();
    cy.wait(`@${alias}`);
    return this;
  }

  // ---- Assertions ----

  protected assertVisible(name: keyof this["selectors"] & string): this {
    this.element(name).should("be.visible");
    return this;
  }

  protected assertText(name: keyof this["selectors"] & string, text: string): this {
    this.element(name).should("be.visible").and("contain.text", text);
    return this;
  }

  // ---- The one place an element is looked up ----

  /** Private: pages never chain Cypress commands onto an element. */
  private element(name: keyof this["selectors"] & string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(this.selectors[name]);
  }
}

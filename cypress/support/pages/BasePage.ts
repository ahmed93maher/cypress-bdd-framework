/**
 * What every page shares: where it lives and how to know it has loaded.
 *
 * Kept deliberately shallow. Pages extend this one class and nothing else;
 * UI shared between pages (navbars, forms) becomes a component, not a deeper
 * subclass.
 */
export abstract class BasePage {
  /** Path relative to baseUrl, e.g. "/admin". */
  protected abstract readonly path: string;

  /** An element that only exists once the page is usable. */
  protected abstract readyIndicator(): Cypress.Chainable<JQuery<HTMLElement>>;

  visit(): this {
    cy.visit(this.path);
    return this.waitUntilReady();
  }

  waitUntilReady(): this {
    this.readyIndicator().should("be.visible");
    return this;
  }

  assertOnPage(): this {
    cy.location("pathname").should("eq", this.path);
    return this.waitUntilReady();
  }
}

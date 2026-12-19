/**
 * One way to find an element. Either a CSS selector, or a CSS selector plus the
 * text the element must contain (for elements with no stable attribute, like a
 * button only identifiable by its label).
 */
export type Selector = string | { css: string; text: string | RegExp };

/** A page's selectors: a name for each element the page object uses. */
export type Selectors = Record<string, Selector>;

/**
 * What every page shares: where it lives, its selectors, and how to know it has
 * loaded.
 *
 * The selector contract, followed by every page:
 *   1. Declare all selectors in one `selectors` map, typed with `Selectors`.
 *   2. Reach elements only through `this.el("name")`, never `cy.get(...)`.
 *   3. Name the element that proves the page is usable in `readyElement`.
 *
 * Because the map's keys are the type parameter, `this.el("usrname")` is a
 * compile error, not a failure halfway through a run.
 *
 * Kept deliberately shallow. Pages extend this one class and nothing else;
 * UI shared between pages becomes a component, not a deeper subclass.
 */
export abstract class BasePage<S extends Selectors = Selectors> {
  /** Path relative to baseUrl, e.g. "/admin". */
  protected abstract readonly path: string;

  /** Every element this page object uses, by name. */
  protected abstract readonly selectors: S;

  /** The selector that only matches once the page is usable. */
  protected abstract readonly readyElement: keyof S;

  /** The element registered under `name` in `selectors`. */
  protected el(name: keyof S): Cypress.Chainable<JQuery<HTMLElement>> {
    const selector = this.selectors[name];
    return typeof selector === "string"
      ? cy.get(selector)
      : cy.contains<HTMLElement>(selector.css, selector.text);
  }

  visit(): this {
    cy.visit(this.path);
    return this.waitUntilReady();
  }

  waitUntilReady(): this {
    this.el(this.readyElement).should("be.visible");
    return this;
  }

  assertOnPage(): this {
    cy.location("pathname").should("eq", this.path);
    return this.waitUntilReady();
  }
}

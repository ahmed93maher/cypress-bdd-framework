/**
 * Contracts: what a page must be able to do, with no code. BasePage implements
 * them, so a missing or mistyped method fails the type-check.
 *
 * They follow Command-Query Separation: commands (Actionable) change the page,
 * checks (Verifiable) only look at it. Both return nothing.
 *
 * Every method takes the selector itself, read from the page's map:
 * `this.click(this.selectors.logout)`.
 */

/** Commands: everything that changes the page. */
export interface Actionable {
  /** Open the page at its path. */
  visit(): void;

  /** Replace a field's value: find it, clear it, type into it. */
  type(selector: string, value: string): void;

  click(selector: string): void;
}

/** What an assertion compares against: nothing, a value, or a value and a match. */
export type Expected = [] | [unknown] | [unknown, unknown];

/**
 * Checks: everything that looks at the page without changing it.
 *
 * One method covers every Cypress assertion: `assertion` is any chainer
 * `.should()` accepts ("be.visible", "contain.text", "have.value",
 * "not.exist", ...), followed by its expected value(s):
 *
 *   assert(this.selectors.error, "contain.text", "Invalid credentials")
 *   assert(this.selectors.submit, "be.disabled")
 *   assert(this.selectors.username, "have.attr", "placeholder", "Enter username")
 *
 * The check is chained onto the element lookup, so Cypress retries it until it
 * passes or times out, exactly like a hand-written cy.get(...).should(...).
 */
export interface Verifiable {
  assert(selector: string, assertion: string, ...expected: Expected): void;
}

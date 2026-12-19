/**
 * Contracts: what a page must be able to do, with no code. BasePage implements
 * them, so a missing or mistyped method fails the type-check.
 *
 * They follow Command-Query Separation: commands (Actionable) change the page,
 * checks (Verifiable) only look at it. Both return nothing.
 */

/**
 * Commands: everything that changes the page. `Name` is the set of selector
 * names a page declares, so each page only accepts its own names.
 */
export interface Actionable<Name extends string = string> {
  /** Open the page at its path. */
  visit(): void;

  /**
   * Replace a field's value: find it, clear it, type into it. Whether the value
   * is hidden from the log is decided by the field itself (a password input),
   * not by the caller.
   */
  type(name: Name, value: string): void;

  click(name: Name): void;
}

/**
 * Checks: everything that looks at the page without changing it.
 *
 * One method covers every Cypress assertion: `assertion` is any chainer
 * `.should()` accepts ("be.visible", "contain.text", "have.value",
 * "not.exist", ...), followed by its expected value(s):
 *
 *   assert("error", "contain.text", "Invalid credentials")
 *   assert("submit", "be.disabled")
 *   assert("username", "have.attr", "placeholder", "Enter username")
 *
 * The check is chained onto the element lookup, so Cypress retries it until it
 * passes or times out, exactly like a hand-written cy.get(...).should(...).
 */
/** What an assertion compares against: nothing, a value, or a value and a match. */
export type Expected = [] | [unknown] | [unknown, unknown];

export interface Verifiable<Name extends string = string> {
  assert(name: Name, assertion: string, ...expected: Expected): void;
}

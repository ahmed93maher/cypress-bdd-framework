/**
 * Contracts: what pages and components must be able to do, with no code.
 * BaseComponent and BasePage implement them, so a missing or mistyped method
 * fails the type-check.
 *
 * They follow Command-Query Separation: commands (Actionable, Navigable)
 * change the page, checks (Verifiable) only look at it. All return nothing.
 *
 * Every method takes the selector itself, read from the class's map:
 * `this.click(this.selectors.logout)`.
 */

/** Commands on elements: everything that changes what is on the page. */
export interface Actionable {
  /** Replace a field's value: find it, clear it, type into it (empty: just clear). */
  type(selector: string, value: string): void;

  click(selector: string): void;

  /** Choose an option of a <select> by its value or visible label. */
  select(selector: string, option: string): void;
}

/** Navigation: only pages have an address to go to. */
export interface Navigable {
  /** Open the page at its path. */
  visit(): void;
}

/** What an assertion compares against: nothing, a value, or a value and a match. */
export type Expected = [] | [unknown] | [unknown, unknown];

/**
 * Checks: everything that looks at the page without changing it.
 *
 * One method covers every Cypress assertion: `assertion` is any chainer
 * `.should()` accepts ("be.visible", "have.text", "have.value",
 * "not.exist", ...), followed by its expected value(s):
 *
 *   assert(this.selectors.error, "have.text", "Invalid credentials")
 *   assert(this.selectors.submit, "be.disabled")
 *   assert(this.selectors.username, "have.attr", "placeholder", "Enter username")
 *
 * The check is chained onto the element lookup, so Cypress retries it until it
 * passes or times out, exactly like a hand-written cy.get(...).should(...).
 */
export interface Verifiable {
  assert(selector: string, assertion: string, ...expected: Expected): void;
}

/**
 * Reading a value off the page, for when a later step needs it (for example
 * the id of a room just created, to clean it up). The value is handed to
 * `use` once Cypress has it, so callers never touch Cypress themselves.
 */
export interface Readable {
  read(selector: string, attribute: string, use: (value: string) => void): void;
}

/**
 * Contracts: what a page must be able to do, with no code. BasePage implements
 * them, so a missing or mistyped method fails the type-check.
 *
 * They follow Command-Query Separation. Commands (this file, so far) change the
 * page and return nothing. Queries (reading or checking the page) will get a
 * contract of their own.
 */

/** Options for typing into a field. */
export interface TypeOptions {
  /** Keep the value out of the Cypress command log (passwords, tokens). */
  secret?: boolean;
}

/**
 * Commands: everything that changes the page. `Name` is the set of selector
 * names a page declares, so each page only accepts its own names.
 */
export interface Actionable<Name extends string = string> {
  /** Open the page at its path. */
  visit(): void;

  /** Replace a field's value: find it, clear it, type into it. */
  type(name: Name, value: string, options?: TypeOptions): void;

  click(name: Name): void;
}

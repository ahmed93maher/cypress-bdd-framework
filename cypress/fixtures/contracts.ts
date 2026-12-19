/**
 * Contracts: what a page must be able to do, with no code. BasePage implements
 * them, so a missing or mistyped method fails the type-check.
 *
 * They follow Command-Query Separation. Commands (this file, so far) change the
 * page and return nothing. Queries (reading or checking the page) will get a
 * contract of their own.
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

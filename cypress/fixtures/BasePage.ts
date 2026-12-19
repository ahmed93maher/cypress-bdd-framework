import { BaseComponent } from "./BaseComponent";
import type { Navigable } from "./contracts";

/**
 * A page: a component with an address. Everything about elements (selectors,
 * type, click, select, assert) comes from BaseComponent; a page adds only
 * where it lives and how to go there.
 *
 * Pages hold the components they show as fields, composition rather than
 * inheritance: `readonly navbar = new AdminNavbar();`, used by steps as
 * `roomsPage.navbar.logOut()`.
 *
 * No "page is ready" step: cy.visit() waits for the page to load, and every
 * action and assertion retries until its element is there.
 */
export abstract class BasePage extends BaseComponent implements Navigable {
  /** Path relative to baseUrl, e.g. "/admin". */
  protected abstract readonly path: string;

  visit(): void {
    cy.visit(this.path);
  }
}

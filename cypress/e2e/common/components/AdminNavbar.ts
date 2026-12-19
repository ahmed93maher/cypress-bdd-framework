import { BaseComponent } from "../../../fixtures/BaseComponent";

/** The navbar on every admin page. Pages that show it hold one: `readonly navbar = new AdminNavbar();` */
export class AdminNavbar extends BaseComponent {
  protected readonly selectors = {
    logout: "nav .navbar-nav.ms-auto button",
  };

  /** Signed in: the admin navbar, with its Logout button, is showing. */
  assertSignedIn(): void {
    this.assert(this.selectors.logout, "be.visible");
  }

  logOut(): void {
    this.click(this.selectors.logout);
  }
}

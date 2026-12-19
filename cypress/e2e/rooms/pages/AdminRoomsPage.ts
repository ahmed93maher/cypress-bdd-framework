import { BasePage } from "../../../fixtures/BasePage";

export class AdminRoomsPage extends BasePage {
  protected readonly path = "/admin/rooms";
  readonly selectors = {
    // The only button in the navbar's right-hand menu.
    logout: "nav .navbar-nav.ms-auto button",
  };

  /** Signed in: the admin navbar, with its Logout button, is showing. */
  assertSignedIn(): void {
    this.assert("logout", "be.visible");
  }

  logOut(): void {
    this.click("logout");
  }
}

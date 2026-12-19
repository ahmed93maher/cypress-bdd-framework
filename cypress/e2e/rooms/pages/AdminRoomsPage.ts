import { BasePage, type Selectors } from "../../../fixtures/BasePage";

const selectors = {
  // The only button in the navbar's right-hand menu.
  logout: "nav .navbar-nav.ms-auto button",
} satisfies Selectors;

export class AdminRoomsPage extends BasePage<typeof selectors> {
  protected readonly path = "/admin/rooms";
  protected readonly selectors = selectors;
  protected readonly readyElement = "logout";

  logOut(): this {
    return this.click("logout");
  }
}

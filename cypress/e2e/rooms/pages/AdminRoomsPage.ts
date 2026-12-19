import { BasePage, type Selectors } from "../../../fixtures/BasePage";

const selectors = {
  logout: { css: "nav button", text: "Logout" },
} satisfies Selectors;

export class AdminRoomsPage extends BasePage<typeof selectors> {
  protected readonly path = "/admin/rooms";
  protected readonly selectors = selectors;
  protected readonly readyElement = "logout";

  logOut(): void {
    this.el("logout").click();
  }
}

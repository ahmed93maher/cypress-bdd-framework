import { BasePage } from "../../../fixtures/BasePage";

export class AdminRoomsPage extends BasePage {
  protected readonly path = "/admin/rooms";

  private readonly selectors = {
    logout: "nav button.btn-outline-danger",
  };

  protected readyIndicator() {
    return cy.get(this.selectors.logout);
  }

  logOut(): void {
    cy.get(this.selectors.logout).should("have.text", "Logout").click();
  }
}

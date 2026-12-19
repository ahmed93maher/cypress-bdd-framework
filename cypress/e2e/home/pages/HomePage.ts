import { BasePage } from "../../../fixtures/BasePage";

/** The guest-facing front page. */
export class HomePage extends BasePage {
  protected readonly path = "/";

  private readonly selectors = {
    welcome: "h1",
  };

  protected readyIndicator() {
    return cy.contains(this.selectors.welcome, "Welcome to");
  }
}

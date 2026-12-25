import { BasePage } from "../../../fixtures/base.page";

/** The guest-facing front page. */
export class HomePage extends BasePage {
  protected readonly path = "/";
  protected readonly selectors = {
    welcome: ".hero-content h1",
  };

  assertWelcomeShown(): void {
    this.assert(this.selectors.welcome, "be.visible");
  }
}

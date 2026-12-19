import { BasePage } from "../../../fixtures/BasePage";

/** The guest-facing front page. */
export class HomePage extends BasePage {
  protected readonly path = "/";
  readonly selectors = {
    welcome: ".hero-content h1",
  };
  protected readonly readyElement = "welcome";
}

import { BasePage, type Selectors } from "../../../fixtures/BasePage";

const selectors = {
  welcome: { css: "h1", text: "Welcome to" },
} satisfies Selectors;

/** The guest-facing front page. */
export class HomePage extends BasePage<typeof selectors> {
  protected readonly path = "/";
  protected readonly selectors = selectors;
  protected readonly readyElement = "welcome";
}

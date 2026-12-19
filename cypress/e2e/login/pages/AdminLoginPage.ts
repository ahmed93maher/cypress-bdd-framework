import { BasePage, type Selectors } from "../../../fixtures/BasePage";

const selectors = {
  username: "#username",
  password: "#password",
  submit: "#doLogin",
  error: ".alert-danger[role='alert']",
} satisfies Selectors;

export class AdminLoginPage extends BasePage<typeof selectors> {
  protected readonly path = "/admin";
  protected readonly selectors = selectors;
  protected readonly readyElement = "submit";

  signIn(username: string, password: string): this {
    return this.waitForRequest("POST", "/ui-api/auth/login", () => {
      this.type("username", username);
      this.type("password", password, { secret: true });
      this.click("submit");
    });
  }

  assertError(message: string): this {
    return this.assertText("error", message);
  }
}

import { BasePage } from "../../../fixtures/BasePage";

export class AdminLoginPage extends BasePage {
  protected readonly path = "/admin";
  readonly selectors = {
    username: "#username",
    password: "#password",
    submit: "#doLogin",
    error: ".alert-danger[role='alert']",
  };

  signIn(username: string, password: string): this {
    return this.waitForRequest("POST", "/ui-api/auth/login", () => {
      this.type("username", username);
      this.type("password", password, { secret: true });
      this.click("submit");
    });
  }

  assertFormShown(): this {
    return this.assertVisible("submit");
  }

  assertError(message: string): this {
    return this.assertText("error", message);
  }
}

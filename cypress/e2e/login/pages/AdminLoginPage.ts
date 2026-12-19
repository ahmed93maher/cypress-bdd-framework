import { BasePage } from "../../../fixtures/BasePage";
import { waitForRequest } from "../../../fixtures/decorators";

export class AdminLoginPage extends BasePage {
  protected readonly path = "/admin";
  readonly selectors = {
    username: "#username",
    password: "#password",
    submit: "#doLogin",
    error: ".alert-danger[role='alert']",
  };

  @waitForRequest("POST", "/ui-api/auth/login")
  signIn(username: string, password: string): void {
    this.type("username", username);
    this.type("password", password);
    this.click("submit");
  }

  assertFormShown(): void {
    this.assert("submit", "be.visible");
  }

  assertError(message: string): void {
    this.assert("error", "be.visible");
    this.assert("error", "contain.text", message);
  }
}

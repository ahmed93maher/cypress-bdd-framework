import { BasePage } from "../../../fixtures/BasePage";
import type { ApiWait } from "../../../fixtures/ApiWait";
import { waitForRequest } from "../../../fixtures/decorators";

const loginRequest: ApiWait = { method: "POST", url: "/ui-api/auth/login" };

export class AdminLoginPage extends BasePage {
  protected readonly path = "/admin";
  readonly selectors = {
    username: "#username",
    password: "#password",
    submit: "#doLogin",
    error: ".alert-danger[role='alert']",
  };

  @waitForRequest(loginRequest)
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

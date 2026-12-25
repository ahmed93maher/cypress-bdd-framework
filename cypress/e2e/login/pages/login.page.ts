import { BasePage } from "../../../fixtures/base.page";
import type { ApiWait } from "../../../fixtures/api-wait.model";
import { waitForRequest } from "../../../fixtures/wait-for-request.decorator";

const loginRequest: ApiWait = { method: "POST", url: "/ui-api/auth/login" };

export class LoginPage extends BasePage {
  protected readonly path = "/admin";
  protected readonly selectors = {
    username: "#username",
    password: "#password",
    submit: "#doLogin",
    error: ".alert-danger[role='alert']",
  };

  @waitForRequest(loginRequest)
  signIn(username: string, password: string): void {
    this.type(this.selectors.username, username);
    this.type(this.selectors.password, password);
    this.click(this.selectors.submit);
  }

  assertFormShown(): void {
    this.assert(this.selectors.submit, "be.visible");
  }

  assertError(message: string): void {
    this.assert(this.selectors.error, "be.visible");
    this.assert(this.selectors.error, "have.text", message);
  }
}

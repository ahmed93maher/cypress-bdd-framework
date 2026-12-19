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
    // Wait on the login request itself instead of a fixed delay.
    cy.intercept("POST", "/ui-api/auth/login").as("login");
    this.el("username").clear().type(username);
    this.el("password").clear().type(password, { log: false });
    this.el("submit").click();
    cy.wait("@login");
    return this;
  }

  errorMessage() {
    return this.el("error");
  }
}

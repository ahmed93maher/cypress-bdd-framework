import { BasePage } from "../../../fixtures/BasePage";

export class AdminLoginPage extends BasePage {
  protected readonly path = "/admin";

  private readonly selectors = {
    username: "#username",
    password: "#password",
    submit: "#doLogin",
    error: ".alert-danger[role='alert']",
  };

  protected readyIndicator() {
    return cy.get(this.selectors.submit);
  }

  signIn(username: string, password: string): this {
    // Wait on the login request itself instead of a fixed delay.
    cy.intercept("POST", "/ui-api/auth/login").as("login");
    cy.get(this.selectors.username).clear().type(username);
    cy.get(this.selectors.password).clear().type(password, { log: false });
    cy.get(this.selectors.submit).click();
    cy.wait("@login");
    return this;
  }

  errorMessage() {
    return cy.get(this.selectors.error);
  }
}

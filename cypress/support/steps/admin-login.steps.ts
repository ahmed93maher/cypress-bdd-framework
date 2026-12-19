import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { AdminLoginPage } from "../pages/AdminLoginPage";
import { AdminRoomsPage } from "../pages/AdminRoomsPage";

// Steps stay thin: each one is a call or two on a page object.
// Selectors and waits live in the pages, never here.
const loginPage = new AdminLoginPage();
const roomsPage = new AdminRoomsPage();

Given("I am on the admin login page", () => {
  loginPage.visit();
});

When("I sign in as the admin", () => {
  // Credentials are env values, which Cypress 16 only hands out through cy.env().
  cy.env<{ ADMIN_USERNAME: string; ADMIN_PASSWORD: string }>([
    "ADMIN_USERNAME",
    "ADMIN_PASSWORD",
  ]).then(({ ADMIN_USERNAME, ADMIN_PASSWORD }) => {
    loginPage.signIn(ADMIN_USERNAME, ADMIN_PASSWORD);
  });
});

When(
  "I sign in with username {string} and password {string}",
  (username: string, password: string) => {
    loginPage.signIn(username, password);
  },
);

Then("I see the rooms page", () => {
  roomsPage.assertOnPage();
});

Then("I can log out", () => {
  roomsPage.logOut();
  cy.location("pathname").should("eq", "/");
});

Then("I see the error {string}", (message: string) => {
  loginPage.errorMessage().should("be.visible").and("contain.text", message);
});

Then("I am still on the login page", () => {
  loginPage.assertOnPage();
});

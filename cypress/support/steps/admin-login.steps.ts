import { Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { pages } from "../pages";

// Steps stay thin: each one is a call or two on a page object.
// Selectors and waits live in the pages, never here. Navigation and
// "which page am I on" are common steps (common.steps.ts).
const loginPage = pages["admin login"];
const roomsPage = pages["admin rooms"];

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

When("I log out", () => {
  roomsPage.logOut();
});

Then("I see the error {string}", (message: string) => {
  loginPage.errorMessage().should("be.visible").and("contain.text", message);
});

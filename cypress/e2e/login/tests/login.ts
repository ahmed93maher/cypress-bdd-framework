import { Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { Users } from "../../../fixtures/Users";
import { pages } from "../../../support/pages";

// The spec file for login.feature: steps only this feature uses.
// Loaded automatically because it shares the feature's name and folder.
// Navigation is a common step
// (cypress/e2e/common/common.steps.ts).
//
// Steps stay thin: each one is a call or two on a page object, with no
// Cypress commands. Selectors live in the pages; Cypress lives in BasePage.
const loginPage = pages["admin login"];
const roomsPage = pages["admin rooms"];
const homePage = pages.home;
const users = Users.Instance;

When("I sign in as the admin", () => {
  users.reset();
  loginPage.signIn(users.username, users.password);
});

When(
  "I sign in with username {string} and password {string}",
  (username: string, password: string) => {
    users.setCredentials(username, password);
    loginPage.signIn(users.username, users.password);
  },
);

When("I log out", () => {
  roomsPage.logOut();
});

Then("I see the error {string}", (message: string) => {
  loginPage.assertError(message);
});

Then("I am signed in to the admin panel", () => {
  roomsPage.assertSignedIn();
});

Then("I see the hotel home page", () => {
  homePage.assertWelcomeShown();
});

Then("the login form is still shown", () => {
  loginPage.assertFormShown();
});

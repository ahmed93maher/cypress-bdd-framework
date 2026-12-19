import { Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { Users } from "../../../fixtures/Users";
import { HomePage } from "../../home/pages/HomePage";
import { AdminRoomsPage } from "../../rooms/pages/AdminRoomsPage";
import { AdminLoginPage } from "../pages/AdminLoginPage";

// The spec file for login.feature: steps only this feature uses.
// Loaded automatically because it shares the feature's name and folder.
//
// Steps stay thin: each one is a call or two on a page object, with no
// Cypress commands. Selectors live in the pages; Cypress lives in BasePage.
const loginPage = new AdminLoginPage();
const roomsPage = new AdminRoomsPage();
const homePage = new HomePage();
const users = Users.Instance;

Given("user visits the login page", () => {
  loginPage.visit();
});

When("user signs in as the admin", () => {
  users.reset();
  loginPage.signIn(users.username, users.password);
});

When(
  "user signs in with username {string} and password {string}",
  (username: string, password: string) => {
    users.setCredentials(username, password);
    loginPage.signIn(users.username, users.password);
  },
);

When("user logs out", () => {
  roomsPage.logOut();
});

Then("user sees the error {string}", (message: string) => {
  loginPage.assertError(message);
});

Then("user is signed in to the admin panel", () => {
  roomsPage.assertSignedIn();
});

Then("user sees the hotel home page", () => {
  homePage.assertWelcomeShown();
});

Then("user still sees the login form", () => {
  loginPage.assertFormShown();
});

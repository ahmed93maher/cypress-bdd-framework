import { Then } from "@badeball/cypress-cucumber-preprocessor";
import { HomePage } from "../../home/pages/HomePage";
import { AdminRoomsPage } from "../../rooms/pages/AdminRoomsPage";
import { AdminLoginPage } from "../pages/AdminLoginPage";

// The spec file for login.feature: steps only this feature uses.
// Loaded automatically because it shares the feature's name and folder.
// Visiting, signing in and logging out are generic steps
// (cypress/e2e/common/common.steps.ts).
//
// Steps stay thin: each one is a call or two on a page object, with no
// Cypress commands. Selectors live in the pages; Cypress lives in BasePage.
const loginPage = new AdminLoginPage();
const roomsPage = new AdminRoomsPage();
const homePage = new HomePage();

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

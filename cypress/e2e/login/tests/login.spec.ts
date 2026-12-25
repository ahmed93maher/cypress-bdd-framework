import { Then } from "@badeball/cypress-cucumber-preprocessor";
import { HomePage } from "../../home/pages/home.page";
import { AdminNavbar } from "../../common/components/admin-navbar.component";
import { LoginPage } from "../pages/login.page";

// The spec file for login.feature: steps only this feature uses.
// Loaded automatically because it shares the feature's name and folder.
// Visiting, signing in and logging out are generic steps
// (cypress/e2e/common/common.spec.ts).
//
// Steps stay thin: each one is a call or two on a page object, with no
// Cypress commands. Selectors live in the pages; Cypress lives in BasePage.
const loginPage = new LoginPage();
const navbar = new AdminNavbar();
const homePage = new HomePage();

Then("user sees the error {string}", (message: string) => {
  loginPage.assertError(message);
});

Then("user is signed in to the admin panel", () => {
  navbar.assertSignedIn();
});

Then("user sees the hotel home page", () => {
  homePage.assertWelcomeShown();
});

Then("user still sees the login form", () => {
  loginPage.assertFormShown();
});

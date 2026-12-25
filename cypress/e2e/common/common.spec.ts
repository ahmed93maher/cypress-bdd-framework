import { Given, When } from "@badeball/cypress-cucumber-preprocessor";
import { Users } from "../../fixtures/users.data";
import { LoginPage } from "../login/pages/login.page";
import { AdminNavbar } from "./components/admin-navbar.component";

/**
 * Generic steps any feature can use: getting to the app, signing in and out.
 * Loaded for every feature (see .cypress-cucumber-preprocessorrc.json).
 *
 * A feature's own checks stay in its spec file; a step lives here when it is
 * not about one feature but something many features need to do along the way.
 */
const loginPage = new LoginPage();
const navbar = new AdminNavbar();
const users = Users.Instance;

Given("user visits the login page", () => {
  loginPage.visit();
});

When("user signs in with username {string}", (username: string) => {
  users.setUsername(username);
  loginPage.signIn(users.username, users.password);
});

When("user logs out", () => {
  navbar.logOut();
});

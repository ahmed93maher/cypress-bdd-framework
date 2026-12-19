import { Given, When } from "@badeball/cypress-cucumber-preprocessor";
import { Users } from "../../fixtures/Users";
import { AdminLoginPage } from "../login/pages/AdminLoginPage";
import { AdminRoomsPage } from "../rooms/pages/AdminRoomsPage";

/**
 * Generic steps any feature can use: getting to the app, signing in and out.
 * Loaded for every feature (see .cypress-cucumber-preprocessorrc.json).
 *
 * A feature's own checks stay in its spec file; a step lives here when it is
 * not about one feature but something many features need to do along the way.
 */
const loginPage = new AdminLoginPage();
const roomsPage = new AdminRoomsPage();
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

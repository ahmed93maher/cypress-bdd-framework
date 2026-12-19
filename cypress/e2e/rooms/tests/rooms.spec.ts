import { Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { RoomsPage } from "../pages/RoomsPage";

// The spec file for rooms.feature: steps only this feature uses.
// Visiting and signing in are generic steps (cypress/e2e/common/common.spec.ts).
const roomsPage = RoomsPage.Instance;

When(
  "user creates a {string} room named {string} priced {string}",
  (type: string, name: string, price: string) => {
    roomsPage.createRoom(name, type, price);
  },
);

When(
  "user tries to create a {string} room named {string} priced {string}",
  (type: string, name: string, price: string) => {
    roomsPage.submitRoom(name, type, price);
  },
);

Then(
  "user sees the latest room listed as {string}, {string}, priced {string}",
  (name: string, type: string, price: string) => {
    roomsPage.assertLatestRoom(name, type, price);
  },
);

Then("user sees the error {string}", (message: string) => {
  roomsPage.assertError(message);
});

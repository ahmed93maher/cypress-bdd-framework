import { AfterAll, Given, Then, When } from "@badeball/cypress-cucumber-preprocessor";
import { RoomsApi } from "../api/rooms.api";
import { buildRoom } from "../data/room.builder";
import { RoomsPage } from "../pages/rooms.page";

// The spec file for rooms.feature: steps only this feature uses.
// Visiting and signing in are generic steps (cypress/e2e/common/common.spec.ts).
const roomsPage = RoomsPage.Instance;
const roomsApi = new RoomsApi();

// Setup through the API: the room exists before the scenario starts using the UI.
Given(
  "a {string} room named {string} priced {string} exists",
  (type: string, name: string, price: string) => {
    roomsApi.create(buildRoom({ roomName: name, type, roomPrice: Number(price) }));
    roomsApi.get().then(({ rooms }) => roomsPage.saveCreatedRoomId(name, rooms));
  },
);

When("user opens the rooms page", () => {
  roomsPage.visit();
});

When(
  "user creates a {string} room named {string} priced {string}",
  (type: string, name: string, price: string) => {
    roomsPage.createRoom(name, type, price);
    roomsApi.get().then(({ rooms }) => roomsPage.saveCreatedRoomId(name, rooms));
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

// Once every scenario in rooms.feature has run, delete the rooms they created.
AfterAll(() => {
  roomsPage.createdRoomIds.forEach((id) => roomsApi.delete(id));
});

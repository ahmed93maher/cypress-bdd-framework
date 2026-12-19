import { BasePage } from "../../../fixtures/BasePage";
import type { ApiWait } from "../../../fixtures/ApiWait";
import { waitForRequest } from "../../../fixtures/decorators";
import { AdminNavbar } from "../../common/components/AdminNavbar";

const createRoomRequest: ApiWait = { method: "POST", url: "/ui-api/room" };

/** The admin rooms page: the room list, with the new-room form under it. */
export class RoomsPage extends BasePage {
  protected readonly path = "/admin/rooms";
  protected readonly selectors = {
    name: "#roomName",
    type: "#type",
    price: "#roomPrice",
    create: "#createRoom",
    error: ".alert-danger",
    // New rooms are appended, so the last row is the room just created.
    latestName: "[data-testid='roomlisting']:last p[id^='roomName']",
    latestType: "[data-testid='roomlisting']:last p[id^='type']",
    latestPrice: "[data-testid='roomlisting']:last p[id^='roomPrice']",
  };

  readonly navbar = new AdminNavbar();

  @waitForRequest(createRoomRequest)
  createRoom(name: string, type: string, price: string): void {
    this.type(this.selectors.name, name);
    this.select(this.selectors.type, type);
    this.type(this.selectors.price, price);
    this.click(this.selectors.create);
  }

  assertLatestRoom(name: string, type: string, price: string): void {
    this.assert(this.selectors.latestName, "have.text", name);
    this.assert(this.selectors.latestType, "have.text", type);
    this.assert(this.selectors.latestPrice, "have.text", price);
  }

  assertError(message: string): void {
    this.assert(this.selectors.error, "be.visible");
    this.assert(this.selectors.error, "have.text", message);
  }
}

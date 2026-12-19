import { BasePage } from "../../../fixtures/BasePage";
import type { ApiWait } from "../../../fixtures/ApiWait";
import { waitForRequest } from "../../../fixtures/decorators";

const createRoomRequest: ApiWait = { method: "POST", url: "/ui-api/room" };

/**
 * The admin rooms page: the room list, with the new-room form under it.
 *
 * A singleton (`RoomsPage.Instance`), so every step file shares one instance
 * and its record of the rooms the tests created, for cleanup once the feature
 * is done.
 */
export class RoomsPage extends BasePage {
  private static instance: RoomsPage | undefined;

  /** The one shared instance, created on first use. */
  static get Instance(): RoomsPage {
    RoomsPage.instance ??= new RoomsPage();
    return RoomsPage.instance;
  }

  // Private, so the only way to get a RoomsPage is RoomsPage.Instance.
  private constructor() {
    super();
  }

  /** Ids of the rooms created through this page, for cleanup. */
  readonly createdRoomIds: number[] = [];

  protected readonly path = "/admin/rooms";
  protected readonly selectors = {
    name: "#roomName",
    type: "#type",
    price: "#roomPrice",
    create: "#createRoom",
    error: ".alert-danger",
    // New rooms are appended, so the last row is the room just created.
    latestRow: "[data-testid='roomlisting']:last",
    latestName: "[data-testid='roomlisting']:last p[id^='roomName']",
    latestType: "[data-testid='roomlisting']:last p[id^='type']",
    latestPrice: "[data-testid='roomlisting']:last p[id^='roomPrice']",
  };

  /** Fill in the new-room form and submit it, whether or not the app accepts it. */
  @waitForRequest(createRoomRequest)
  submitRoom(name: string, type: string, price: string): void {
    this.type(this.selectors.name, name);
    this.select(this.selectors.type, type);
    this.type(this.selectors.price, price);
    this.click(this.selectors.create);
  }

  /**
   * Create a room that must succeed: submit it, wait until it is the last row
   * of the list (the list refreshes after the create request), then record its
   * id for cleanup.
   */
  createRoom(name: string, type: string, price: string): void {
    this.submitRoom(name, type, price);
    this.assert(this.selectors.latestName, "have.text", name);
    this.saveLatestRoomId();
  }

  assertLatestRoom(name: string, type: string, price: string): void {
    this.assert(this.selectors.latestName, "have.text", name);
    this.assert(this.selectors.latestType, "have.text", type);
    this.assert(this.selectors.latestPrice, "have.text", price);
  }

  /**
   * Record the id of the last room in the list. Only correct once the new room
   * is confirmed as the last row, which createRoom() does first. Rows are
   * rendered with id="room<id>".
   */
  private saveLatestRoomId(): void {
    this.read(this.selectors.latestRow, "id", (rowId) => {
      this.createdRoomIds.push(Number(rowId.replace("room", "")));
    });
  }

  assertError(message: string): void {
    this.assert(this.selectors.error, "be.visible");
    this.assert(this.selectors.error, "have.text", message);
  }
}

import { BasePage } from "../../../fixtures/base.page";
import type { ApiWait } from "../../../fixtures/api-wait.model";
import { waitForRequest } from "../../../fixtures/wait-for-request.decorator";
import type { Room } from "../data/room.model";

const createRoomRequest: ApiWait = { method: "POST", url: "/ui-api/room" };

/**
 * The admin rooms page: the room list, with the new-room form under it.
 *
 * A singleton (`RoomsPage.Instance`), so every step file shares one instance
 * and its record of the rooms the tests created. The steps fetch the room list
 * through RoomsApi and delete those rooms once the feature is done (AfterAll
 * in rooms.spec.ts); the page itself makes no API calls.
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
    latestName: "[data-testid='roomlisting']:last p[id^='roomName']",
    latestType: "[data-testid='roomlisting']:last p[id^='type']",
    latestPrice: "[data-testid='roomlisting']:last p[id^='roomPrice']",
  };

  /** Fill in the new-room form and submit it, waiting for the create request. */
  @waitForRequest(createRoomRequest)
  createRoom(name: string, type: string, price: string): void {
    this.type(this.selectors.name, name);
    this.select(this.selectors.type, type);
    this.type(this.selectors.price, price);
    this.click(this.selectors.create);
  }

  /**
   * Record the room just created, for cleanup: the newest room in `rooms` with
   * this name. A refused room isn't in the list, so nothing is recorded.
   */
  saveCreatedRoomId(name: string, rooms: Room[]): void {
    const room = rooms.filter((room) => room.roomName === name).pop();
    if (room) this.createdRoomIds.push(room.roomid);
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

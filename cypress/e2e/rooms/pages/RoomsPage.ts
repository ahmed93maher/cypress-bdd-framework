import { BasePage } from "../../../fixtures/BasePage";
import type { ApiWait } from "../../../fixtures/ApiWait";
import { waitForRequest } from "../../../fixtures/decorators";
import { RoomsApi } from "../api/RoomsApi";

const createRoomRequest: ApiWait = { method: "POST", url: "/ui-api/room" };

/**
 * The admin rooms page: the room list, with the new-room form under it.
 *
 * A singleton (`RoomsPage.Instance`), so every step file shares one instance
 * and its record of the rooms the tests created, deleted once the feature is
 * done (AfterAll in rooms.spec.ts).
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

  private readonly api = new RoomsApi();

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

  /**
   * Fill in the new-room form and submit it, then record the new room's id for
   * cleanup. Works for rooms the app refuses too: then there is no id to record.
   */
  createRoom(name: string, type: string, price: string): void {
    this.submitRoom(name, type, price);
    this.saveCreatedRoomId(name);
  }

  /** Delete every room recorded in createdRoomIds, through the API. */
  deleteCreatedRooms(): void {
    for (const id of this.createdRoomIds.splice(0)) this.api.delete(id);
  }

  assertLatestRoom(name: string, type: string, price: string): void {
    this.assert(this.selectors.latestName, "have.text", name);
    this.assert(this.selectors.latestType, "have.text", type);
    this.assert(this.selectors.latestPrice, "have.text", price);
  }

  @waitForRequest(createRoomRequest)
  private submitRoom(name: string, type: string, price: string): void {
    this.type(this.selectors.name, name);
    this.select(this.selectors.type, type);
    this.type(this.selectors.price, price);
    this.click(this.selectors.create);
  }

  /**
   * Ask the API for the room's id. Runs after the create request has finished
   * (submitRoom waits for it), so a created room is already there; a refused
   * one has no id and nothing is recorded.
   */
  private saveCreatedRoomId(name: string): void {
    this.api.findIdByName(name, (id) => {
      if (id !== undefined) this.createdRoomIds.push(id);
    });
  }

  assertError(message: string): void {
    this.assert(this.selectors.error, "be.visible");
    this.assert(this.selectors.error, "have.text", message);
  }
}

import { BaseApi } from "../../../fixtures/base.api";
import type { Room } from "../data/room.model";

/** The rooms endpoints of the app's API, one method per endpoint. */
export class RoomsApi extends BaseApi {
  /** GET /ui-api/room: every room. */
  get(): Cypress.Chainable<{ rooms: Room[] }> {
    return this.request<{ rooms: Room[] }>({ method: "GET", url: "/ui-api/room" });
  }

  /** POST /ui-api/room: create a room (the response carries no id). */
  create(room: Omit<Room, "roomid">): Cypress.Chainable<object> {
    return this.request<object>({ method: "POST", url: "/ui-api/room", body: room });
  }

  /** DELETE /ui-api/room/{id} */
  delete(id: number): Cypress.Chainable<object> {
    return this.request<object>({ method: "DELETE", url: `/ui-api/room/${id}` });
  }
}

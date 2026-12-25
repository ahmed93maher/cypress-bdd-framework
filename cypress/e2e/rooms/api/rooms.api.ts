import { BaseApi } from "../../../fixtures/base.api";

/** A room as the app's API returns it. */
export interface Room {
  roomid: number;
  roomName: string;
}

/** The rooms endpoints of the app's API, one method per endpoint. */
export class RoomsApi extends BaseApi {
  /** GET /ui-api/room: every room. */
  get(): Cypress.Chainable<{ rooms: Room[] }> {
    return this.request<{ rooms: Room[] }>({ method: "GET", url: "/ui-api/room" });
  }

  /** DELETE /ui-api/room/{id} */
  delete(id: number): Cypress.Chainable<object> {
    return this.request<object>({ method: "DELETE", url: `/ui-api/room/${id}` });
  }
}

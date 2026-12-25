import { BaseApi } from "../../../fixtures/BaseApi";

interface Room {
  roomid: number;
  roomName: string;
}

/** The rooms part of the app's API. */
export class RoomsApi extends BaseApi {
  /**
   * The id of the newest room with this name, or undefined if there is none
   * (for example because the app refused to create it).
   */
  findIdByName(name: string, use: (id: number | undefined) => void): void {
    this.request({ method: "GET", url: "/ui-api/room" }, (body) => {
      const { rooms } = body as { rooms: Room[] };
      const ids = rooms.filter((room) => room.roomName === name).map((room) => room.roomid);
      use(ids.length > 0 ? Math.max(...ids) : undefined);
    });
  }

  delete(id: number): void {
    this.request({ method: "DELETE", url: `/ui-api/room/${id}` });
  }
}

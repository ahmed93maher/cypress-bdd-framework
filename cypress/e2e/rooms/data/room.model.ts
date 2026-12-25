/**
 * A room, as the app's API returns it (GET) and takes it (POST).
 *
 * One model for both: a room that hasn't been saved yet is the same thing
 * without the id the app assigns, `Omit<Room, "roomid">`.
 */
export interface Room {
  roomid: number;
  roomName: string;
  type: string;
  accessible: boolean;
  description: string;
  image: string;
  roomPrice: number;
  features: string[];
}

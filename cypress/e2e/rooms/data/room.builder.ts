import type { Room } from "./room.model";

/**
 * A complete, valid room, with only the fields a test cares about overridden:
 *
 *   buildRoom({ roomName: "Garden 301", type: "Suite", roomPrice: 300 })
 *
 * Every other field gets a sensible default, so tests don't repeat (or drift
 * on) details like the description or image that they never check.
 */
export function buildRoom(overrides: Partial<Omit<Room, "roomid">> = {}): Omit<Room, "roomid"> {
  return {
    roomName: "Test room",
    type: "Single",
    accessible: false,
    description: "A room created by the test suite.",
    image: "https://www.mwtestconsultancy.co.uk/img/room1.jpg",
    roomPrice: 100,
    features: ["WiFi", "TV"],
    ...overrides,
  };
}

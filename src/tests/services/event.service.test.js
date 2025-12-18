import * as eventService from "../../services/event.service.js";
import { events } from "../../data/store.js";

beforeEach(() => {
  events.length = 0;
});

describe("Event Service", () => {
  test("should create event", () => {
    const event = eventService.createEvent(
      {
        title: "Conference",
        description: "Tech event",
        date: "2025-01-01",
        time: "10:00"
      },
      "organizer-1"
    );

    expect(event.title).toBe("Conference");
    expect(events.length).toBe(1);
  });

  test("should update event", () => {
    const event = eventService.createEvent(
      { title: "Old Title" },
      "organizer-1"
    );

    const updated = eventService.updateEvent(
      event.id,
      { title: "New Title" },
      "organizer-1"
    );

    expect(updated.title).toBe("New Title");
  });

  test("should not update event by non-owner", () => {
    const event = eventService.createEvent({ title: "Test" }, "org-1");

    expect(() =>
      eventService.updateEvent(event.id, { title: "Hack" }, "org-2")
    ).toThrow("Unauthorized");
  });

  test("should register participant", () => {
    const event = eventService.createEvent({ title: "Meetup" }, "org-1");

    eventService.registerForEvent(event.id, "user-1");

    expect(event.participants).toContain("user-1");
  });
});

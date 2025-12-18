import { jest } from "@jest/globals";

jest.unstable_mockModule("../../services/event.service.js", () => ({
  createEvent: jest.fn(),
  getEvents: jest.fn(),
  updateEvent: jest.fn(),
  deleteEvent: jest.fn(),
  registerForEvent: jest.fn()
}));

jest.unstable_mockModule("../../services/email.service.js", () => ({
  sendEmail: jest.fn()
}));

const controller = await import("../../controllers/event.controller.js");
const eventService = await import("../../services/event.service.js");

const { create } = controller;

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn();
  return res;
};

describe("Event Controller (ESM)", () => {
  test("create event success", () => {
    eventService.createEvent.mockReturnValue({ id: "1" });

    const req = {
      body: { title: "Test" },
      user: { id: "org-1" }
    };
    const res = mockRes();

    create(req, res);

    expect(eventService.createEvent).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(201);
  });
});

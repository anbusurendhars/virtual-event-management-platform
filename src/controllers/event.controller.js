import * as eventService from "../services/event.service.js";
import { sendEmail } from "../services/email.service.js";
import { users } from "../data/store.js";

export const create = (req, res) => {
  try {
    const event = eventService.createEvent(req.body, req.user.id);
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const list = (req, res) => {
  res.json(eventService.getEvents());
};

export const update = (req, res) => {
  try {
    const event = eventService.updateEvent(
      req.params.id,
      req.body,
      req.user.id
    );
    res.json(event);
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

export const remove = (req, res) => {
  try {
    eventService.deleteEvent(req.params.id, req.user.id);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(403).json({ message: err.message });
  }
};

export const register = async (req, res) => {
  try {
    const event = eventService.registerForEvent(req.params.id, req.user.id);
    const user = users.find((u) => u.id === req.user.id);
    await sendEmail(
      user.email,
      "Event Registration",
      `Registered for ${event.title}`
    );
    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

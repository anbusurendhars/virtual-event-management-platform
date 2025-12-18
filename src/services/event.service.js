import { events } from "../data/store.js";
import { v4 as uuid } from "uuid";

export const createEvent = (data, organizerId) => {
  const event = {
    id: uuid(),
    ...data,
    organizerId,
    participants: [],
  };
  events.push(event);
  return event;
};

export const getEvents = () => events;

export const updateEvent = (eventId, data, userId) => {
  const event = events.find((e) => e.id === eventId);
  if (!event) throw new Error("Event not found");
  if (event.organizerId !== userId) throw new Error("Unauthorized");

  Object.assign(event, data);
  return event;
};

export const deleteEvent = (eventId, userId) => {
  const index = events.findIndex((e) => e.id === eventId);
  if (index === -1) throw new Error("Event not found");
  if (events[index].organizerId !== userId) throw new Error("Unauthorized");

  events.splice(index, 1);
};

export const registerForEvent = (eventId, userId) => {
  const event = events.find((e) => e.id === eventId);
  if (!event) throw new Error("Event not found");

  if (event.participants.includes(userId)) {
    throw new Error("Already registered");
  }

  event.participants.push(userId);
  return event;
};

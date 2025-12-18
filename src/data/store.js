export const users = [
  {
    id: "uuid",
    name: "John",
    email: "john@example.com",
    passwordHash: "...",
    role: "organizer" | "attendee",
  },
];

export const events = [
  {
    id: "uuid",
    title: "Tech Conference",
    description: "Annual event",
    date: "2025-01-10",
    time: "10:00",
    organizerId: "userId",
    participants: ["userId1", "userId2"],
  },
];

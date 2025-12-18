# Virtual Event Management Backend (In-Memory)

A simple **Node.js + Express** backend for managing virtual events with **JWT authentication**, **role-based authorization**, and **in-memory data storage**. This project demonstrates user registration, login, event creation, event management, and participant registration without using a database.

## Features

- User registration & login
- Password hashing using **bcrypt**
- Authentication using **JWT**
- Role-based authorization (`organizer`, `attendee`)
- Event CRUD operations (organizers only)
- Event registration for attendees
- In-memory storage (no database)
- Async email notification simulation
- RESTful API design

---

## Installation & Setup

### Install Dependencies
```bash
npm install
```

### Run Server
```bash
npm run start
```

Server will start at:
```
http://localhost:3000
```
### Run Tests
```bash
npm run test
```

---

## Authentication

### Register User
**POST** `/register`
```json
{
  "email": "user@test.com",
  "password": "123456",
  "role": "organizer"
}
```
---

### Login User
**POST** `/login`
```json
{
  "email": "user@test.com",
  "password": "123456"
}
```

Response:
```json
{
  "token": "JWT_TOKEN"
}
```

Use token in headers:
```
Authorization: Bearer JWT_TOKEN
```

---

## Event Management

> Only users with role `organizer` can manage events

### Create Event
**POST** `/events`
```json
{
  "title": "Node.js Workshop",
  "description": "Backend fundamentals",
  "date": "2025-12-20",
  "time": "10:00 AM"
}
```

---

### Get All Events
**GET** `/events`

---

### Update Event
**PUT** `/events/:id`
```json
{
  "title": "Updated Event Title"
}
```

---

### Delete Event
**DELETE** `/events/:id`

---

## Event Registration (Attendees)

### Register for Event
**POST** `/events/:id/register
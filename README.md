# EventPulse API

A production-grade Backend API for an Event Management Platform, built as a
graduation project. EventPulse lets admins publish events and send live
announcements, while attendees browse, search, and register for events with
real-time updates.

## Tech Stack

- **Node.js** & **Express** — server and routing
- **MongoDB** & **Mongoose** — database and schema modeling
- **Socket.io** — real-time announcements via rooms
- **JWT** & **bcryptjs** — authentication and password hashing
- **express-validator** — request validation
- **Jest** & **Supertest** — unit and integration testing
- **Swagger** — interactive API documentation

## Features

- MVC architecture (`models/`, `controllers/`, `routes/`, `middleware/`, `utils/`, `config/`)
- JWT authentication with role-based authorization (`attendee` / `admin`)
- Full Events CRUD with filtering, pagination, sorting, and case-insensitive search
- Event registration system with capacity limits and double-registration prevention
- Real-time announcements per event using Socket.io rooms, persisted to MongoDB
- Centralized error handling and input validation (422 on invalid payloads)
- Unit + integration test suite
- Swagger docs at `/api-docs` and a health check at `/health`

## Local Installation

```bash
git clone <your-repo-url> StudentID-EventPulse
cd StudentID-EventPulse
npm install
cp .env.example .env   # then fill in your own values
npm run seed            # populates sample categories, events, and an admin user
npm run dev              # starts the server with nodemon
```

Default seeded logins:

| Role     | Email                  | Password      |
|----------|-------------------------|---------------|
| Admin    | admin@eventpulse.com    | admin1234     |
| Attendee | sara@eventpulse.com     | attendee1234  |

Run the test suite:

```bash
npm test
```

## Environment Variables

| Variable        | Description                                  |
|-----------------|-----------------------------------------------|
| `PORT`          | Port the server listens on                    |
| `NODE_ENV`      | `development` \| `production` \| `test`       |
| `MONGO_URI`     | MongoDB connection string                     |
| `JWT_SECRET`    | Secret used to sign JWTs                      |
| `JWT_EXPIRES_IN`| JWT expiry (e.g. `7d`)                        |

## API Endpoint Summary

| Method | Endpoint                     | Description                                  | Access        |
|--------|-------------------------------|-----------------------------------------------|---------------|
| POST   | `/api/auth/register`          | Register a new user                          | Public        |
| POST   | `/api/auth/login`             | Log in and receive a JWT                      | Public        |
| GET    | `/api/events`                 | List events (filter, paginate, sort, search)  | Public        |
| GET    | `/api/events/:id`             | Get one event (populated)                     | Public        |
| POST   | `/api/events`                 | Create an event                               | Admin only    |
| PATCH  | `/api/events/:id`             | Update an event                               | Admin only    |
| DELETE | `/api/events/:id`             | Delete an event                               | Admin only    |
| POST   | `/api/registrations`          | Register for an event                         | Authenticated |
| GET    | `/api/registrations/my`       | List my registrations                         | Authenticated |
| DELETE | `/api/registrations/:id`      | Cancel my registration                        | Authenticated |
| POST   | `/api/announcements`          | Send a real-time announcement                 | Admin only    |
| GET    | `/api/announcements/:eventId` | Get announcement history for an event         | Public        |
| GET    | `/health`                     | Health check (uptime, DB status)              | Public        |
| GET    | `/api-docs`                   | Interactive Swagger documentation             | Public        |

## Real-Time Announcements (Socket.io)

Clients join an event's room to receive live announcements:

```js
const socket = io('http://localhost:3000');
socket.emit('join-event', eventId);
socket.on('announcement', (message) => console.log(message));
```

Admins trigger a broadcast by calling `POST /api/announcements`, which
persists the message and emits it to `io.to(eventId)`.

## Deployment

- **Database:** MongoDB Atlas (M0 free tier), with `0.0.0.0/0` allowed in Network Access.
- **API:** Deployed to Vercel via `vercel.json`, with `MONGO_URI`, `JWT_SECRET`, and `NODE_ENV=production` set as environment variables.
- **Live Deployment Link:** _add your deployed Vercel URL here_

## Project Structure

```
├── app.js
├── seed.js
├── config/          # db connection, swagger config
├── models/          # Mongoose schemas
├── controllers/      # business logic
├── routes/          # route definitions
├── middleware/       # auth, role checks, validation, error handler
├── validators/       # express-validator rule chains
├── utils/            # AppError, asyncHandler
├── socket/           # Socket.io setup (rooms, events)
├── tests/
│   ├── unit/
│   └── integration/
└── postman/          # Postman collection + environment
```

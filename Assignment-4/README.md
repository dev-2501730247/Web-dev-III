# Lab 4 - Secure Connect and Communication Platform

Course: Web Dev III (Unit 4)

A Node.js backend with secure authentication, a protected Notes API and real-time chat.

## Features
- **Signup / Login** - passwords hashed with bcrypt
- **JWT authentication** - stateless sessions, token expiry set in `.env`
- **Protected routes** - middleware rejects requests without a valid token
- **Role-based access** - user role is stored in the token (default `user`)
- **Notes API** - create, read, update, delete (per logged-in user)
- **Real-time chat** - Socket.IO, connection authenticated with the JWT
- **Event-driven logging** - Node.js `EventEmitter` event bus (`chat:connected`, `chat:message`)
- **dotenv** - all secrets kept in `.env`

## Tech stack
Node.js, Express, MongoDB (native driver), bcrypt, jsonwebtoken, dotenv, Socket.IO

## Project structure
```
server.js
src/
  config/db.js
  controllers/authController.js, noteController.js
  events/eventBus.js
  middleware/auth.js, socketAuth.js
  routes/authRoutes.js, noteRoutes.js
testChat.js, testchat2.js   (Socket.IO test clients)
testrun/                    (screenshots)
```

## Setup
```bash
npm install
cp .env.example .env     # then edit the values
npm start
```
MongoDB must be running (local or Atlas). Server runs at `http://localhost:5000`.

## API endpoints
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | No | Register a user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/notes` | Bearer token | List own notes |
| POST | `/api/notes` | Bearer token | Create a note |
| PUT | `/api/notes/:id` | Bearer token | Update a note |
| DELETE | `/api/notes/:id` | Bearer token | Delete a note |

Send the token as `Authorization: Bearer <token>`.

## Socket.IO chat
Connect with `io("http://localhost:5000", { auth: { token } })`.
- Emit `chat:message` with `{ message: "text" }` (1-1000 characters)
- Listen for `chat:message` (broadcast to everyone) and `chat:error`

To try it, log in as two users and run each client with its own token:
```bash
env TOKEN=<token1> node testChat.js
env TOKEN=<token2> node testchat2.js
```

## Test results
### Fig 1 - Signup and login
![Signup](testrun/fig1-signup.png)
![Login](testrun/fig1-login.png)

### Fig 2 - Notes API blocked without a token, allowed with a valid JWT
![No token](testrun/fig2-no-token.png)
![With token](testrun/fig2-with-token.png)

### Fig 3 - Real-time chat via Socket.IO
![Chat](testrun/fig3-chat.png)


### Notes CRUD
![Create](testrun/note-create.png)
![List](testrun/post-note-list.png)
![Update](testrun/note-update.png)
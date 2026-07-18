# Project 2: Backend API Development

A simple Node.js + Express REST API for managing "users" — built for
DecodeLabs Full Stack Internship, Project 2.

## What this project does

- `GET /users` → returns the list of all users
- `GET /users/:id` → returns one user by id (404 if not found)
- `POST /users` → creates a new user (validates `name` and `email`)

All responses use correct HTTP status codes (200, 201, 400, 404, 500).

## Folder structure

```
project2-backend-api/
├── package.json
├── server.js          <- starts the app, wires everything together
└── routes/
    └── users.js       <- all /users route logic + validation
```

## Setup (run these exact commands)

1. Unzip this folder and open a terminal inside it (VS Code terminal is fine).

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

4. You should see in your terminal:
   ```
   Server listening at http://localhost:3000
   ```

Leave that terminal running — the server is now live. Open a **second**
terminal (or use Postman/your browser) to test it.

## How to test each endpoint

### 1. Check the server is alive
Open this URL in your browser:
```
http://localhost:3000/
```
You should see: `{"message":"Project 2 API is running. Try GET /users"}`

### 2. Get all users
Browser or:
```
curl http://localhost:3000/users
```

### 3. Get one user by id
```
curl http://localhost:3000/users/1
```
Try an id that doesn't exist, like `/users/999`, and you should get a `404`.

### 4. Create a new user (POST)
This one needs a JSON body, so use `curl` (or Postman):
```
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"Jinsar\",\"email\":\"jinsar@example.com\"}"
```
(On Windows PowerShell, the quoting can be finicky — Postman is easier if
you have it installed. In Postman: method = POST, URL = http://localhost:3000/users,
Body → raw → JSON, then paste `{"name": "Jinsar", "email": "jinsar@example.com"}`.)

### 5. Test validation (should fail with 400)
```
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" -d "{\"name\":\"\"}"
```
This should return a `400` error saying name is required, because we
never trust data coming from the client without checking it first.

## Stopping the server
Go back to the terminal where it's running and press `Ctrl + C`.

## Notes on how it maps to the Project 2 brief

- **API endpoints (GET/POST):** done — see `routes/users.js`
- **Handle user input and responses:** `express.json()` middleware parses
  incoming JSON; every route sends back a JSON response with a status code
- **Validate basic data:** the POST route checks `name` and `email` before
  accepting them, and rejects duplicate emails
- **RESTful naming:** routes are nouns (`/users`), not verbs (`/getUsers`)
- **Status codes:** 200 (success), 201 (created), 400 (bad input),
  404 (not found), 500 (server error, via the global error handler)

## What's NOT included (on purpose, per the brief)
- No database — data lives in memory and resets on restart. A real
  database comes in a later project.
- No frontend connection yet — this is a standalone backend, same as
  Project 1 was a standalone frontend. They aren't wired together here.

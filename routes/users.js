// routes/users.js
// All routes related to the "users" resource

const express = require('express');
const router = express.Router();

// In-memory "database" (an array). Resets every time the server restarts.
// Fine for this project; a real database comes in a later project.
let users = [
  { id: 1, name: 'Ali Raza', email: 'ali@example.com' },
  { id: 2, name: 'Sara Khan', email: 'sara@example.com' },
];

let nextId = 3; // keeps track of the next id to assign

// ------------------------------------------------------------------
// GET /users
// Returns the full list of users.
// ------------------------------------------------------------------
router.get('/', (req, res) => {
  res.status(200).json(users);
});

// ------------------------------------------------------------------
// GET /users/:id
// Returns a single user by id, or 404 if not found.
// ------------------------------------------------------------------
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: `User with id ${id} not found` });
  }

  res.status(200).json(user);
});

// ------------------------------------------------------------------
// POST /users
// Creates a new user. Expects JSON body: { "name": "...", "email": "..." }
// ------------------------------------------------------------------
router.post('/', (req, res) => {
  const { name, email } = req.body;

  // --- Validation (this is the "Never trust the client" rule) ---
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Field "name" is required and must be a non-empty string' });
  }

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Field "email" is required and must be a valid email string' });
  }

  const emailAlreadyUsed = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (emailAlreadyUsed) {
    return res.status(400).json({ error: 'A user with this email already exists' });
  }

  // --- Create the new user ---
  const newUser = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
  };

  users.push(newUser);

  // 201 Created is the correct status code for a successful POST that creates something
  res.status(201).json(newUser);
});

module.exports = router;

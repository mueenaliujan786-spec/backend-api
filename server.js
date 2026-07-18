// server.js
// Entry point for the Backend API (Project 2)

const express = require('express');
const usersRouter = require('./routes/users');

const app = express();
const PORT = 3000;

// Middleware: parses incoming JSON request bodies into req.body
app.use(express.json());

// Simple request logger, so you can see every request in your terminal
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Root route, just to confirm the server is alive
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Project 2 API is running. Try GET /users' });
});

// Mount the users routes under /users
app.use('/users', usersRouter);

// 404 handler: runs if no route above matched
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler: catches anything thrown/passed via next(err)
app.use((err, req, res, next) => {
  // Malformed JSON in the request body is the CLIENT's fault, not the server's,
  // so it should be a 400 (Bad Request), not a 500 (Internal Server Error).
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }

  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
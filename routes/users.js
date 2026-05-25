// ============================================================
//  Users Router — RESTful Resource: /api/users
//  "Resources are Nouns. Methods are Verbs."
//
//  GET    /api/users          → List all users         (200)
//  GET    /api/users/:id      → Get single user        (200 / 404)
//  POST   /api/users          → Create a user          (201)
//  PUT    /api/users/:id      → Update a user          (200 / 404)
//  DELETE /api/users/:id      → Delete a user          (204 / 404)
// ============================================================

const router  = require('express').Router();
const store   = require('../data/store');
const { validateUser } = require('../middleware/validate');

// ── GET /api/users ───────────────────────────────────────────
// Supports optional query filter: ?role=intern
router.get('/', (req, res) => {
  let users = store.users;

  // Filter by role if query param provided
  if (req.query.role) {
    users = users.filter(u => u.role === req.query.role);
  }

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

// ── GET /api/users/:id ───────────────────────────────────────
router.get('/:id', (req, res) => {
  const id   = parseInt(req.params.id);
  const user = store.users.find(u => u.id === id);

  if (!user) {
    // 404 Not Found — resource doesn't exist
    return res.status(404).json({
      success: false,
      error: `User with id ${id} not found`,
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// ── POST /api/users ──────────────────────────────────────────
// validateUser middleware runs first (Gatekeeper Rule)
router.post('/', validateUser, (req, res) => {
  const { name, email, role = 'intern' } = req.body;

  // Check for duplicate email (Semantic Validation)
  const duplicate = store.users.find(u => u.email === email);
  if (duplicate) {
    return res.status(409).json({
      success: false,
      error: 'A user with this email already exists',
    });
  }

  const newUser = {
    id: store.getNextUserId(),
    name:      name.trim(),
    email:     email.toLowerCase().trim(),
    role,
    createdAt: new Date().toISOString().split('T')[0],
  };

  store.users.push(newUser);

  // 201 Created — resource was successfully created
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: newUser,
  });
});

// ── PUT /api/users/:id ───────────────────────────────────────
router.put('/:id', (req, res) => {
  const id    = parseInt(req.params.id);
  const index = store.users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `User with id ${id} not found`,
    });
  }

  const { name, email, role } = req.body;
  const user = store.users[index];

  // Only update fields that were provided
  if (name)  user.name  = name.trim();
  if (email) user.email = email.toLowerCase().trim();
  if (role)  user.role  = role;

  store.users[index] = user;

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: user,
  });
});

// ── DELETE /api/users/:id ────────────────────────────────────
router.delete('/:id', (req, res) => {
  const id    = parseInt(req.params.id);
  const index = store.users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `User with id ${id} not found`,
    });
  }

  store.users.splice(index, 1);

  // 204 No Content — success but nothing to return
  res.status(204).send();
});

module.exports = router;

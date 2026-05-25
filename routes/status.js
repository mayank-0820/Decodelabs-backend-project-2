// ============================================================
//  Status Router — /api/status
//  Health check endpoint — standard in every production API
//  "Portfolio Impact: Low Latency. High Availability."
// ============================================================

const router = require('express').Router();
const store  = require('../data/store');

router.get('/', (req, res) => {
  const uptime = process.uptime();
  const hours   = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);
  const seconds = Math.floor(uptime % 60);

  res.status(200).json({
    success: true,
    status: 'healthy',
    project: 'DecodeLabs P2 — Backend API Development',
    batch: 2026,
    timestamp: new Date().toISOString(),
    uptime: `${hours}h ${minutes}m ${seconds}s`,
    dataStore: {
      users: store.users.length,
      tasks: store.tasks.length,
    },
    endpoints: [
      { method: 'GET',    path: '/api/users',             description: 'List all users' },
      { method: 'GET',    path: '/api/users/:id',         description: 'Get user by id' },
      { method: 'POST',   path: '/api/users',             description: 'Create a new user' },
      { method: 'PUT',    path: '/api/users/:id',         description: 'Update a user' },
      { method: 'DELETE', path: '/api/users/:id',         description: 'Delete a user' },
      { method: 'GET',    path: '/api/tasks',             description: 'List all tasks' },
      { method: 'GET',    path: '/api/tasks/:id',         description: 'Get task by id' },
      { method: 'GET',    path: '/api/tasks/user/:uid',   description: 'Get tasks by user' },
      { method: 'POST',   path: '/api/tasks',             description: 'Create a new task' },
      { method: 'PUT',    path: '/api/tasks/:id/status',  description: 'Update task status' },
      { method: 'DELETE', path: '/api/tasks/:id',         description: 'Delete a task' },
    ],
  });
});

module.exports = router;

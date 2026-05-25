// ============================================================
//  DecodeLabs — Project 2: Backend API Development
//  Full Stack Industrial Training Kit | Batch 2026
//  "Build with Integrity. Validate Everything. Communicate Clearly."
// ============================================================

const express = require('express');
const app = express();

// ── Middleware ───────────────────────────────────────────────
app.use(express.json());                  // Parse JSON bodies
app.use(require('./middleware/logger'));   // Request logger
app.use(require('./middleware/cors'));     // CORS headers

// ── Routes ──────────────────────────────────────────────────
app.use('/api/users',   require('./routes/users'));
app.use('/api/tasks',   require('./routes/tasks'));
app.use('/api/status',  require('./routes/status'));

// ── Root endpoint ────────────────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'DecodeLabs Project 2 API is live',
    version: '1.0.0',
    batch: 2026,
    endpoints: {
      users:  '/api/users',
      tasks:  '/api/tasks',
      status: '/api/status',
    },
  });
});

// ── 404 Handler (unknown routes) ─────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.originalUrl,
  });
});

// ── Global Error Handler ─────────────────────────────────────
// Catches any unhandled errors thrown in route handlers
app.use((err, req, res, next) => {
  console.error('[SERVER ERROR]', err.message);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message,
  });
});

// ── Start Server ─────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\nDecodeLabs API running at http://localhost:${PORT}`);
  console.log(`Try: GET  http://localhost:${PORT}/`);
  console.log(`Try: GET  http://localhost:${PORT}/api/users`);
  console.log(`Try: GET  http://localhost:${PORT}/api/tasks\n`);
});

module.exports = app;

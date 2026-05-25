// ============================================================
//  Data Validation Middleware
//  "The Gatekeeper Rule: Never Trust the Client."
//  Two layers:
//    1. Syntactic Validation — Is the format correct?
//    2. Semantic Validation  — Is the logic valid?
// ============================================================

/**
 * Validates incoming user data (POST /api/users)
 */
const validateUser = (req, res, next) => {
  const { name, email, role } = req.body;
  const errors = [];

  // ── Layer 1: Syntactic Validation ────────────────────────
  // Are required fields present?
  if (!name)  errors.push('Field "name" is required');
  if (!email) errors.push('Field "email" is required');

  // Is the email format correct?
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    errors.push('Field "email" must be a valid email address');
  }

  // Is name long enough?
  if (name && name.trim().length < 2) {
    errors.push('Field "name" must be at least 2 characters');
  }

  // ── Layer 2: Semantic Validation ─────────────────────────
  // Is the role a valid option?
  const validRoles = ['admin', 'mentor', 'intern'];
  if (role && !validRoles.includes(role)) {
    errors.push(`Field "role" must be one of: ${validRoles.join(', ')}`);
  }

  // If any errors exist → 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors,
    });
  }

  next(); // All good — pass control to the route handler
};

/**
 * Validates incoming task data (POST /api/tasks)
 */
const validateTask = (req, res, next) => {
  const { title, userId, priority } = req.body;
  const errors = [];

  if (!title)  errors.push('Field "title" is required');
  if (!userId) errors.push('Field "userId" is required');

  if (title && title.trim().length < 3) {
    errors.push('Field "title" must be at least 3 characters');
  }

  if (userId && !Number.isInteger(Number(userId))) {
    errors.push('Field "userId" must be an integer');
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (priority && !validPriorities.includes(priority)) {
    errors.push(`Field "priority" must be one of: ${validPriorities.join(', ')}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors,
    });
  }

  next();
};

module.exports = { validateUser, validateTask };

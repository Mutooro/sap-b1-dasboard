const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { generateToken } = require('../middleware/auth');

/**
 * Dashboard users — in production, replace with a real database.
 * Passwords are bcrypt hashed. To generate a hash for a new password:
 *   node -e "const b=require('bcryptjs'); b.hash('yourpassword',10).then(console.log)"
 *
 * Default user:  admin / admin123
 */
const DASHBOARD_USERS = (() => {
  const raw = process.env.DASHBOARD_USERS;
  if (raw) {
    try {
      return JSON.parse(raw);
    } catch {
      console.warn('⚠ DASHBOARD_USERS env var is not valid JSON, using defaults');
    }
  }
  // Fallback default — change immediately in production
  return [
    {
      id: 1,
      username: 'admin',
      // bcrypt hash of 'admin123'
      passwordHash: '$2a$10$wWtjZUZpK.8U06Nhq1tZ9ePVYJ9unaA6IBgTX/mzqEps4AVoiAo4.',
      role: 'admin',
      name: 'Administrator',
    },
  ];
})();

/**
 * POST /api/auth/login
 * Validates dashboard credentials and returns a signed JWT.
 * The JWT is then used for all subsequent /api/* calls.
 * SAP B1 Service Layer auth is handled server-side (service account).
 */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  const user = DASHBOARD_USERS.find(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken({
    id: user.id,
    username: user.username,
    name: user.name,
    role: user.role,
  });

  console.log(`✅ Dashboard login: ${user.username} (${user.role})`);

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
    },
    expiresIn: process.env.JWT_EXPIRES_IN || '8h',
  });
});

/**
 * POST /api/auth/logout
 * Clears server-side session info (client should delete token).
 */
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

/**
 * GET /api/auth/me
 * Returns the currently authenticated user (requires JWT).
 * Used by the frontend to restore session on page reload.
 */
const { authenticate } = require('../middleware/auth');
router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;

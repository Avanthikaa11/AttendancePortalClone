// // attendance-server/routes/auth.js
// const express = require('express');
// const router = express.Router();
// const crypto = require('crypto');

// // For demo only: in-memory map of tokens -> userId (replace with DB)
// const resetTokens = new Map();

// // Simulate user lookup - replace with DB calls
// const users = new Map(); // key: email -> { id, email, passwordHash }

// function createToken() {
//   return crypto.randomBytes(20).toString('hex');
// }

// router.post('/forgot', (req, res) => {
//   const { email } = req.body;
//   // find user
//   const user = Array.from(users.values()).find(u => u.email === email);
//   if (!user) {
//     // respond with success to avoid revealing accounts
//     return res.json({ message: 'If that account exists, a reset token has been created.' });
//   }
//   const token = createToken();
//   // store token with expiration (demo: no expiry)
//   resetTokens.set(token, user.id);
//   // In production, send email here. For demo return the token.
//   return res.json({ message: 'token created', token });
// });

// router.post('/reset', (req, res) => {
//   const { token, password } = req.body;
//   const userId = resetTokens.get(token);
//   if (!userId) return res.status(400).json({ message: 'Invalid or expired token' });
//   // update user's password in DB (demo)
//   const user = users.get(userId);
//   if (!user) return res.status(400).json({ message: 'User not found' });
//   user.passwordHash = password; // hash in real app
//   resetTokens.delete(token);
//   return res.json({ message: 'Password reset successful' });
// });

// module.exports = router;

// routes/auth.js
const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const { pool, query } = require('../config/db');

// For demo: in-memory reset tokens map (same behavior as original)
const resetTokens = new Map();

// NOTE: In production, replace the in-memory maps with DB tables.
// Simulated users map (for demo) — if you already have user table implement accordingly.
const users = new Map(); // key: id -> { id, email, passwordHash }

// helper to create token
function createToken() {
  return crypto.randomBytes(20).toString('hex');
}

// POST /api/forgot
router.post('/forgot', async (req, res) => {
  const { email } = req.body;
  // Try to find the user in employees or admins (example)
  try {
    const adminRows = await query('SELECT id, email FROM admins WHERE email = ?', [email]);
    const empRows = await query('SELECT id, email FROM employees WHERE email = ?', [email]);
    let userId = null;
    if (adminRows.length) userId = `admin:${adminRows[0].id}`;
    else if (empRows.length) userId = `emp:${empRows[0].id}`;

    if (!userId) {
      // respond with success to avoid revealing accounts
      return res.json({ message: 'If that account exists, a reset token has been created.' });
    }

    const token = createToken();
    resetTokens.set(token, userId);
    // In production: store token in DB and send email. For demo return it.
    return res.json({ message: 'token created', token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/reset
router.post('/reset', async (req, res) => {
  const { token, password } = req.body;
  const userId = resetTokens.get(token);
  if (!userId) return res.status(400).json({ message: 'Invalid or expired token' });

  try {
    const hashed = await bcrypt.hash(password, 10);
    // parse userId prefix to determine admin or employee
    const [type, id] = userId.split(':');
    if (type === 'admin') {
      await pool.execute('UPDATE admins SET password = ? WHERE id = ?', [hashed, id]);
    } else if (type === 'emp') {
      await pool.execute('UPDATE employees SET password = ? WHERE id = ?', [hashed, id]);
    } else {
      return res.status(400).json({ message: 'User not found' });
    }

    resetTokens.delete(token);
    return res.json({ message: 'Password reset successful' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

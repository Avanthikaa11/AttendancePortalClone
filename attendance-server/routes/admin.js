// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// const Admin = require('../models/Admin');
// const Employee = require('../models/Employee');
// const authAdmin = require('../middleware/authAdmin');

// // register admin
// router.post('/register', async (req, res) => {
//   try {
//     const { email, password, confirmPassword } = req.body;
//     if (!email || !password || !confirmPassword) return res.status(400).json({ message: 'Missing fields' });
//     if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
//     if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match' });

//     const existing = await Admin.findOne({ email });
//     if (existing) return res.status(400).json({ message: 'Admin already exists' });

//     const hash = await bcrypt.hash(password, 10);
//     const admin = await Admin.create({ email, password: hash });

//     const token = jwt.sign({ adminId: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
//     res.json({ message: 'Admin registered', token });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // login admin
// router.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ message: 'Missing fields' });

//     const admin = await Admin.findOne({ email });
//     if (!admin) return res.status(400).json({ message: 'Invalid credentials' });

//     const ok = await bcrypt.compare(password, admin.password);
//     if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

//     const token = jwt.sign({ adminId: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
//     res.json({ message: 'Login success', token });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// // add employee (protected)
// router.post('/add-employee', authAdmin, async (req, res) => {
//   try {
//     const { name, email, phone, batchCode } = req.body;
//     if (!name || !email || !batchCode) return res.status(400).json({ message: 'Missing required fields' });

//     // check email uniqueness
//     const exists = await Employee.findOne({ email });
//     if (exists) return res.status(400).json({ message: 'Employee with this email already exists' });

//     // sequence for this batchCode
//     const countForBatch = await Employee.countDocuments({ batchCode });
//     const seq = String(countForBatch + 1).padStart(3, '0'); // 001, 002
//     const employeeId = `emp${batchCode}-${seq}`; // e.g. emp0225-001

//     const defaultPassword = 'codevocado123';
//     const hashed = await bcrypt.hash(defaultPassword, 10);

//     const emp = await Employee.create({
//       employeeId,
//       name,
//       email,
//       phone,
//       batchCode,
//       password: hashed
//     });

//     res.json({ message: 'Employee added', employeeId: emp.employeeId });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;

/// server/routes/admin.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { pool, query } = require('../config/db');
const authAdmin = require('../middleware/authAdmin');

/**
 * POST /api/admin/register
 * Body: { email, password, confirmPassword }
 */
router.post('/register', async (req, res) => {
  try {
    const { email, password, confirmPassword } = req.body;
    if (!email || !password || !confirmPassword) return res.status(400).json({ message: 'Missing fields' });
    if (password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });
    if (password !== confirmPassword) return res.status(400).json({ message: 'Passwords do not match' });

    // check existing admin
    const existing = await query('SELECT id FROM admins WHERE email = ?', [email]);
    if (existing.length) return res.status(400).json({ message: 'Admin already exists' });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO admins (email, password) VALUES (?, ?)',
      [email, hash]
    );

    const adminId = result.insertId;
    // IMPORTANT: token payload contains id and role
    const token = jwt.sign({ id: adminId, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ message: 'Admin registered', token });
  } catch (err) {
    console.error('Admin register error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /api/admin/login
 * Body: { email, password }
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Missing fields' });

    const rows = await query('SELECT id, password, email FROM admins WHERE email = ?', [email]);
    if (!rows.length) return res.status(400).json({ message: 'Invalid credentials' });

    const admin = rows[0];
    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    // token includes id and role so frontend can reliably detect admin
    const token = jwt.sign({ id: admin.id, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ message: 'Login success', token, admin: { id: admin.id, email: admin.email } });
  } catch (err) {
    console.error('Admin login error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /api/admin/add-employee
 * Protected: authAdmin
 * Body: { name, email, phone, batchCode }
 */
router.post('/add-employee', authAdmin, async (req, res) => {
  try {
    const { name, email, phone, batchCode } = req.body;
    if (!name || !email || !batchCode) return res.status(400).json({ message: 'Missing required fields' });

    // check email uniqueness
    const exists = await query('SELECT id FROM employees WHERE email = ?', [email]);
    if (exists.length) return res.status(400).json({ message: 'Employee with this email already exists' });

    // count existing for batch to generate sequence (preserve original logic)
    const cntRows = await query('SELECT COUNT(*) as cnt FROM employees WHERE batch_code = ?', [batchCode]);
    const countForBatch = cntRows[0].cnt || 0;
    const seq = String(countForBatch + 1).padStart(3, '0'); // 001, 002
    const employeeId = `emp${batchCode}-${seq}`; // e.g. emp0225-001

    const defaultPassword = 'codevocado123';
    const hashed = await bcrypt.hash(defaultPassword, 10);

    const [result] = await pool.execute(
      'INSERT INTO employees (employee_id, name, email, phone, batch_code, password) VALUES (?, ?, ?, ?, ?, ?)',
      [employeeId, name, email, phone || null, batchCode, hashed]
    );

    res.json({ message: 'Employee added', employeeId });
  } catch (err) {
    console.error('Add employee error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

// // routes/adminEmployees.js
// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');
// // const authAdmin = require('../middleware/authAdmin'); // use if you have admin auth
// const Employee = require('../models/Employee');

// // helper: generate next employeeId like emp{batchCode}-NNN
// async function generateEmployeeId(batchCode) {
//   // find existing employees with batchCode and get highest numeric suffix
//   const existing = await Employee.find({ batchCode, employeeId: new RegExp(`^emp${batchCode}-\\d{3}$`) })
//     .sort({ createdAt: -1 })
//     .limit(1)
//     .lean();

//   if (!existing || existing.length === 0) {
//     return `emp${batchCode}-001`;
//   }
//   const lastId = existing[0].employeeId; // e.g., emp0225-012
//   const parts = lastId.split('-');
//   const lastNum = parseInt(parts[1], 10) || 0;
//   const nextNum = (lastNum + 1).toString().padStart(3, '0');
//   return `emp${batchCode}-${nextNum}`;
// }

// // POST /api/admin/add-employee
// router.post('/add-employee', /* authAdmin, */ async (req, res) => {
//   try {
//     const { name, email, phone, batchCode } = req.body;
//     if (!name || !batchCode) return res.status(400).json({ message: 'Missing fields' });

//     const employeeId = await generateEmployeeId(batchCode);

//     // default password
//     const defaultPassword = 'codevocado123';
//     const hashed = await bcrypt.hash(defaultPassword, 10);

//     const newEmp = await Employee.create({
//       name,
//       email,
//       phone,
//       batchCode,
//       employeeId,
//       password: hashed
//     });

//     return res.json({ message: 'Employee created', employeeId: newEmp.employeeId });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: 'Server error' });
//   }
// });

// // GET /api/admin/employees
// router.get('/employees', /* authAdmin, */ async (req, res) => {
//   try {
//     const list = await Employee.find().sort({ createdAt: -1 }).lean();
//     res.json({ employees: list });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;

// routes/adminEmployees.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
// const authAdmin = require('../middleware/authAdmin'); // enable if needed
const { pool, query } = require('../config/db');

// helper: generate next employeeId like emp{batchCode}-NNN (uses count approach)
async function generateEmployeeId(batchCode) {
  const cntRows = await query('SELECT COUNT(*) as cnt FROM employees WHERE batch_code = ?', [batchCode]);
  const count = cntRows[0].cnt || 0;
  const seq = String(count + 1).padStart(3, '0');
  return `emp${batchCode}-${seq}`;
}

// POST /api/admin/add-employee
router.post('/add-employee', /* authAdmin, */ async (req, res) => {
  try {
    const { name, email, phone, batchCode } = req.body;
    if (!name || !batchCode) return res.status(400).json({ message: 'Missing fields' });

    const employeeId = await generateEmployeeId(batchCode);
    const defaultPassword = 'codevocado123';
    const hashed = await bcrypt.hash(defaultPassword, 10);

    await pool.execute(
      'INSERT INTO employees (employee_id, name, email, phone, batch_code, password) VALUES (?, ?, ?, ?, ?, ?)',
      [employeeId, name, email || null, phone || null, batchCode, hashed]
    );

    return res.json({ message: 'Employee created', employeeId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/admin/employees
router.get('/employees', /* authAdmin, */ async (req, res) => {
  try {
    const list = await query('SELECT id, employee_id, name, email, phone, batch_code, created_at FROM employees ORDER BY created_at DESC');
    res.json({ employees: list });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


// // routes/employee.js
// const express = require('express');
// const router = express.Router();
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// const Employee = require('../models/Employee');

// // LOGIN - returns JWT + employee basic info
// router.post('/login', async (req, res) => {
//   try {
//     const { employeeId, password } = req.body;
//     if (!employeeId || !password) return res.status(400).json({ message: 'Missing fields' });

//     const emp = await Employee.findOne({ employeeId });
//     if (!emp) return res.status(400).json({ message: 'Invalid credentials' });

//     const ok = await bcrypt.compare(password, emp.password);
//     if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

//     // sign a JWT
//     const token = jwt.sign({ id: emp._id, role: 'employee' }, process.env.JWT_SECRET, { expiresIn: '7d' });

//     // return token + basic employee info
//     return res.json({
//       message: 'Login success',
//       token,
//       employee: { employeeId: emp.employeeId, name: emp.name, email: emp.email }
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: 'Server error' });
//   }
// });

// // (keep your forgot and reset routes here)

// module.exports = router;


// routes/employee.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { pool, query } = require('../config/db');

// POST /api/employee/login
router.post('/login', async (req, res) => {
  try {
    const { employeeId, password } = req.body;
    if (!employeeId || !password) return res.status(400).json({ message: 'Missing fields' });

    const rows = await query('SELECT id, employee_id, name, email, password FROM employees WHERE employee_id = ?', [employeeId]);
    if (!rows.length) return res.status(400).json({ message: 'Invalid credentials' });

    const emp = rows[0];
    const ok = await bcrypt.compare(password, emp.password);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });

    // sign a JWT — keep same payload fields as original (id and role)
    const token = jwt.sign({ id: emp.id, role: 'employee' }, process.env.JWT_SECRET, { expiresIn: '7d' });

    return res.json({
      message: 'Login success',
      token,
      employee: { employeeId: emp.employee_id, name: emp.name, email: emp.email }
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

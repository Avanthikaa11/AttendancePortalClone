// routes/attendance.js
const express = require('express');
const router = express.Router();
const { pool, query } = require('../config/db');
const authEmployee = require('../middleware/authEmployee');

/**
 * Helper: strip data URL prefix if present
 * e.g. "data:image/jpeg;base64,/9j/4AAQ..." -> "/9j/4AAQ..."
 */
function stripDataUrlPrefix(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return null;
  const idx = dataUrl.indexOf('base64,');
  if (idx === -1) return dataUrl;
  return dataUrl.slice(idx + 7);
}

// POST /api/employee/attendance
router.post('/employee/attendance', authEmployee, async (req, res) => {
  try {
    // accept either employeeId or employee_id (client may send either)
    const employeeId = req.body.employeeId || req.body.employee_id;
    const image = req.body.image || req.body.imageData || req.body.image_data || null;
    const location = req.body.location || null;

    if (!employeeId) return res.status(400).json({ message: 'employeeId required' });

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB'); // dd/mm/yyyy
    const inTime = now.toLocaleTimeString('en-GB');

    // prepare image fields: store if present, but strip data URL prefix
    const imageStored = image ? 1 : 0;
    const imageData = image ? stripDataUrlPrefix(image) : null;

    // Optionally: truncate imageData to a maximum length to avoid huge DB rows
    // const MAX_IMAGE_LEN = 2 * 1024 * 1024; // 2MB base64 ~ 1.5MB binary
    // if (imageData && imageData.length > MAX_IMAGE_LEN) imageData = imageData.slice(0, MAX_IMAGE_LEN);

    const [result] = await pool.execute(
      `INSERT INTO attendance
       (employee_id, image_stored, image_data, date_str, in_time, out_time, status, location)
       VALUES (?, ?, ?, ?, ?, NULL, ?, ?)`,
      [employeeId, imageStored, imageData, dateStr, inTime, 'Present', location]
    );

    // fetch the inserted row
    const rows = await query('SELECT * FROM attendance WHERE id = ?', [result.insertId]);
    if (!rows.length) return res.status(500).json({ message: 'Failed to retrieve attendance record' });

    const row = rows[0];

    // normalize returned object for frontend: camelCase + id
    const attendance = {
      id: row.id,
      employeeId: row.employee_id,
      date: row.date_str,
      inTime: row.in_time,
      outTime: row.out_time,
      status: row.status,
      location: row.location,
      imageStored: !!row.image_stored,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };

    return res.json({ message: 'Attendance recorded', attendance });
  } catch (err) {
    console.error('attendance error', err);
    return res.status(500).json({ message: 'Server error saving attendance' });
  }
});

// GET /api/employee/attendance/:employeeId
router.get('/employee/attendance/:employeeId', authEmployee, async (req, res) => {
  try {
    const employeeId = req.params.employeeId;
    const rows = await query('SELECT * FROM attendance WHERE employee_id = ? ORDER BY created_at DESC LIMIT 50', [employeeId]);

    // normalize rows for frontend (camelCase keys)
    const attendance = rows.map(r => ({
      id: r.id,
      employeeId: r.employee_id,
      date: r.date_str,
      inTime: r.in_time,
      outTime: r.out_time,
      status: r.status,
      location: r.location,
      imageStored: !!r.image_stored,
      createdAt: r.created_at,
      updatedAt: r.updated_at
    }));

    res.json({ attendance });
  } catch (err) {
    console.error('attendance fetch error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/employee/attendance/stats/:employeeId
router.get('/employee/attendance/stats/:employeeId', authEmployee, async (req, res) => {
  try {
    const { employeeId } = req.params;
    const rows = await query(
      `SELECT date_str AS date, COUNT(*) AS present
       FROM attendance
       WHERE employee_id = ?
       GROUP BY date_str
       ORDER BY STR_TO_DATE(date_str, '%d/%m/%Y') DESC
       LIMIT 12`,
      [employeeId]
    );

    const data = rows.map(r => ({ date: r.date, present: Number(r.present) }));
    res.json({ data });
  } catch (err) {
    console.error('stats error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

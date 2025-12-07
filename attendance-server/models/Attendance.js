// models/Attendance.js
const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  employeeId: { type: String, required: true },
  imageStored: { type: Boolean, default: false }, // true if image was sent
  imageData: { type: String }, // store base64 (optional, can be large) — or remove if not needed
  date: { type: String }, // e.g. '05/12/2025'
  inTime: { type: String },
  outTime: { type: String },
  status: { type: String, default: 'Present' },
  location: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Attendance', AttendanceSchema);

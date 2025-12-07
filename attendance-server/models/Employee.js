// models/Employee.js
const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, unique: true, sparse: true },
  phone: { type: String },
  employeeId: { type: String, unique: true, required: true },
  batchCode: { type: String },
  password: { type: String, required: true },
  resetToken: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Employee', EmployeeSchema);

// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["admin", "student"], required: true },
  // if a student user corresponds to a Student document
  studentRef: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  resetToken: { type: String },          // for forgot-password
  resetTokenExp: { type: Date },
});

module.exports = mongoose.model("User", userSchema);

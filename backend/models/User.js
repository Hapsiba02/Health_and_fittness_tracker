const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  age: Number,
  height: Number,
  weight: Number,
  goal: String, // weight loss, gain, etc.
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

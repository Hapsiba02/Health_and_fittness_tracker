const mongoose = require('mongoose');

const ExerciseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: String,
  duration: Number,
  caloriesBurned: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Exercise', ExerciseSchema);

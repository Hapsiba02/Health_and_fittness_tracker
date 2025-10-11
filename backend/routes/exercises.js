const express = require('express');
const router = express.Router();
const Exercise = require('../models/Exercise');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT
const auth = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: "No token, authorization denied" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Token is not valid" });
  }
};

// Get all exercises for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const exercises = await Exercise.find({ user: req.user.id });
    res.json(exercises);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Add a new exercise
router.post('/', auth, async (req, res) => {
  const { name, duration, caloriesBurned } = req.body;
  try {
    const exercise = new Exercise({
      user: req.user.id,
      name,
      duration,
      caloriesBurned
    });
    await exercise.save();
    res.json(exercise);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;

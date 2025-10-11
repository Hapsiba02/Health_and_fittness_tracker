const express = require('express');
const router = express.Router();
const Meal = require('../models/Meal');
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

// Get all meals
router.get('/', auth, async (req, res) => {
  const meals = await Meal.find({ user: req.user.id });
  res.json(meals);
});

// Add meal
router.post('/', auth, async (req, res) => {
  const { name, calories, protein, carbs, fat } = req.body;
  const meal = new Meal({ user: req.user.id, name, calories, protein, carbs, fat });
  await meal.save();
  res.json(meal);
});

module.exports = router;

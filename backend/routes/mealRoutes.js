const express = require('express');
const router = express.Router();
const { addMeal, getMeals } = require('../controllers/mealController');
const authMiddleware = require('../middleware/authMiddleware'); // ✅ this must exist

router.post('/', authMiddleware, addMeal);
router.get('/', authMiddleware, getMeals);

module.exports = router;

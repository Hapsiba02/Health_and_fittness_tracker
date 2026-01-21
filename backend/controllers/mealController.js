import Meal from "../models/mealModel.js";

export const addMeal = async (req, res) => {
  try {
    const { meal, calories } = req.body;
    const userId = req.user.id; // from JWT middleware

    const newMeal = new Meal({ userId, meal, calories });
    await newMeal.save();

    res.status(201).json(newMeal);
  } catch (error) {
    res.status(500).json({ message: "Server error while adding meal" });
  }
};

export const getMeals = async (req, res) => {
  try {
    const userId = req.user.id;
    const meals = await Meal.find({ userId }).sort({ date: -1 });
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: "Error fetching meals" });
  }
};

export const deleteMeal = async (req, res) => {
  try {
    const { id } = req.params;
    await Meal.findByIdAndDelete(id);
    res.json({ message: "Meal deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting meal" });
  }
};

const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const mealPlanController = require('../controllers/mealPlanController');

// @route   GET /api/meal-plans
// @desc    Get meal plan for a specific week (query param: start_date)
router.get('/', auth, mealPlanController.getMealPlan);

// @route   POST /api/meal-plans
// @desc    Create or Update meal plan for a week
router.post('/', auth, mealPlanController.updateMealPlan);

module.exports = router;

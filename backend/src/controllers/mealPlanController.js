const { MealPlan, Recipe } = require('../models');
const { Op } = require('sequelize');

exports.getMealPlan = async (req, res) => {
    try {
        const { start_date } = req.query; // 'YYYY-MM-DD'
        if (!start_date) {
            return res.status(400).json({ message: 'start_date is required' });
        }

        const mealPlan = await MealPlan.findOne({
            where: {
                user_id: req.userId,
                week_start: start_date
            }
        });

        if (!mealPlan) {
            return res.json({ plan: {}, week_start: start_date }); // Return empty plan structure
        }

        res.json(mealPlan);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateMealPlan = async (req, res) => {
    try {
        const { start_date, plan } = req.body;

        // Check if exists
        let mealPlan = await MealPlan.findOne({
            where: {
                user_id: req.userId,
                week_start: start_date
            }
        });

        if (mealPlan) {
            // Update
            // Ensure we merge or replace? Usually replace for the week from UI state
            mealPlan.plan = plan;
            await mealPlan.save();
        } else {
            // Create
            mealPlan = await MealPlan.create({
                user_id: req.userId,
                week_start: start_date,
                plan
            });
        }

        res.json(mealPlan);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

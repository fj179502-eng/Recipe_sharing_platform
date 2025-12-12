const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const upload = require('../middlewares/upload');
const recipeController = require('../controllers/recipeController');

// @route   GET /api/recipes
router.get('/', recipeController.getRecipes);

// @route   POST /api/recipes
router.post('/', auth, upload.single('photo'), recipeController.createRecipe);

// @route   GET /api/recipes/:id
router.get('/:id', recipeController.getRecipeById);

// @route   PUT /api/recipes/:id
router.put('/:id', auth, upload.single('photo'), recipeController.updateRecipe);

// @route   DELETE /api/recipes/:id
router.delete('/:id', auth, recipeController.deleteRecipe);

// @route   POST /api/recipes/:id/like
router.post('/:id/like', auth, recipeController.toggleLike);

module.exports = router;
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const shoppingListController = require('../controllers/shoppingListController');

// @route   GET /api/shopping-lists
router.get('/', auth, shoppingListController.getShoppingList);

// @route   POST /api/shopping-lists
router.post('/', auth, shoppingListController.createShoppingList);

// @route   PUT /api/shopping-lists/:id
router.put('/:id', auth, shoppingListController.updateShoppingList);

// @route   DELETE /api/shopping-lists/:id
router.delete('/:id', auth, shoppingListController.deleteShoppingList);

module.exports = router;

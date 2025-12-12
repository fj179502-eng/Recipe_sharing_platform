const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const userController = require('../controllers/userController');

// @route   GET /api/users/profile
router.get('/profile', auth, userController.getProfile);

// @route   PUT /api/users/profile
router.put('/profile', auth, userController.updateProfile);

// @route   GET /api/users/favorites
router.get('/favorites', auth, userController.getFavorites);

// @route   GET /api/users/:id
router.get('/:id', userController.getUserById);

// @route   POST /api/users/follow/:id
router.post('/follow/:id', auth, userController.followUser);

module.exports = router;
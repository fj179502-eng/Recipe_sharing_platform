// src/routes/interactionRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { toggleLike, addComment, deleteComment } = require('../controllers/interactionController');

// likes
router.post('/recipes/:recipeId/like', authMiddleware, toggleLike);

// comments
router.post('/recipes/:recipeId/comments', authMiddleware, addComment);
router.delete('/comments/:commentId', authMiddleware, deleteComment);

module.exports = router;

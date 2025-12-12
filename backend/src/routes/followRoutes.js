// src/routes/followRoutes.js
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { toggleFollow, getFollowers, getFollowing } = require('../controllers/followController');

router.post('/:userId/toggle', authMiddleware, toggleFollow);
router.get('/:userId/followers', getFollowers);
router.get('/:userId/following', getFollowing);

module.exports = router;

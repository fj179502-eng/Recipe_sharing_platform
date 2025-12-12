const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { Op } = require('sequelize');

const upload = require('../middlewares/upload');
const authController = require('../controllers/authController');

// @route   POST /api/auth/register
router.post('/register', upload.single('avatar'), authController.register);

// @route   POST /api/auth/login
router.post('/login', authController.login);

module.exports = router;

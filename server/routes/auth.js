
const express = require('express');
const router = express.Router();

const {
  register,
  login,
  forgotPassword,
  resetPassword,
} = require('../controllers/authController');

// Register a new user
router.post('/register', register);

// Log in an existing user
router.post('/login', login);

// Request a password-reset email
router.post('/forgot-password', forgotPassword);

// Set a new password using the reset token
router.post('/reset-password/:token', resetPassword);

module.exports = router;
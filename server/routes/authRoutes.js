const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

// @route   POST /api/auth/register
// @desc    Register a new user
router.post("/register", register);

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post("/login", login); 

// Note: You can add a 'logout' route here later if you move to cookies,
// but for now, the frontend handles logout by clearing localStorage.

module.exports = router;
const express = require("express");
const router = express.Router();
const { getProfile, updatePoints } = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/profile", authMiddleware, getProfile);
router.put("/points", authMiddleware, updatePoints);

module.exports = router;
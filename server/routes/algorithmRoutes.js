const express = require("express");
const router = express.Router();
const {
  saveAlgorithmRun,
  getUserActivities,
} = require("../controllers/algorithmController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/run", authMiddleware, saveAlgorithmRun);
router.get("/history", authMiddleware, getUserActivities);

module.exports = router;
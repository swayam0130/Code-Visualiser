const express = require("express");
const router = express.Router();
const {
  awardPoints,
  getBadges,
} = require("../controllers/gamificationController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/points", authMiddleware, awardPoints);
router.get("/badges", getBadges);

module.exports = router;
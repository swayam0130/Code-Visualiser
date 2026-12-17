const User = require("../models/User");
const Badge = require("../models/Badge");

// Award points + badges
exports.awardPoints = async (req, res) => {
  try {
    const { points } = req.body;

    if (!points || points <= 0) {
      return res.status(400).json({ message: "Invalid points value" });
    }

    const user = await User.findById(req.user?.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Initialize if undefined
    user.points = user.points || 0;
    user.badges = user.badges || [];

    user.points += points;

    // Get all badges
    const badges = await Badge.find();

    // Check which new badges to add
    badges.forEach((badge) => {
      if (
        user.points >= badge.pointsRequired &&
        !user.badges.includes(badge._id)
      ) {
        user.badges.push(badge._id);
      }
    });

    await user.save();

    res.json({
      message: "Points awarded successfully",
      points: user.points,
      badges: user.badges,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all badges
exports.getBadges = async (req, res) => {
  try {
    const badges = await Badge.find();
    res.json(badges);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
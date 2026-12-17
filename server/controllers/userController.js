const User = require("../models/User");

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user?.id)
      .populate("badges")
      .select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update points
exports.updatePoints = async (req, res) => {
  try {
    const { points } = req.body;

    if (!points || points <= 0) {
      return res.status(400).json({ message: "Invalid points value" });
    }

    const user = await User.findById(req.user?.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.points = user.points || 0;
    user.points += points;

    await user.save();

    res.json({
      message: "Points updated",
      points: user.points,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const Activity = require("../models/Activity");
const { runAlgorithm } = require("../services/executionEngine");

exports.saveAlgorithmRun = async (req, res) => {
  try {
    const { algorithm, input } = req.body;

    if (!algorithm || !input) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 🔥 Run algorithm on backend
    const { steps, result } = runAlgorithm(algorithm, input);

    const activity = await Activity.create({
      userId: req.user?.id || null,
      algorithm,
      input,
      steps,
      result, // ✅ store result also
    });

    res.status(201).json(activity);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get user activities
exports.getUserActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      userId: req.user?.id,
    }).sort({ createdAt: -1 });

    res.json(activities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
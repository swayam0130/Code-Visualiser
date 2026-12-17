const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    algorithm: String,
    input: String,
    steps: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);
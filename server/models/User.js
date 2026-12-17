const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      select: false, // Hides password from API responses by default
    },
    // --- Gamification Fields ---
    coins: {
      type: Number,
      default: 0,
    },
    points: {
      type: Number,
      default: 0,
    },
    xp: {
      type: Number,
      default: 0,
    },
    streak: {
      type: Number,
      default: 0,
    },
    // --- Activity Tracking ---
    activityStats: {
      visualized: { type: Number, default: 0 },
      debugged: { type: Number, default: 0 },
      understood: { type: Number, default: 0 },
    },
    // --- Relationships ---
    badges: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Badge",
      },
    ],
  },
  { 
    timestamps: true,
    toJSON: { virtuals: true }, // Ensure virtuals show up in JSON
    toObject: { virtuals: true }
  }
);

/**
 * Creative Virtual: Calculate Level based on XP
 * Every 1000 XP = 1 Level
 */
userSchema.virtual("level").get(function () {
  return Math.floor(this.xp / 1000) + 1;
});

module.exports = mongoose.model("User", userSchema);
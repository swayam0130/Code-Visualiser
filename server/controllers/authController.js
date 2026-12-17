const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken"); // 1. Added JWT import

exports.login = async (req, res) => {
  try {
    // 1. Clean the input to match the database format
    const email = req.body.email.trim().toLowerCase();
    const { password } = req.body;

    console.log("Searching for cleaned email:", email);

    // 2. Explicitly select password because of "select: false" in User.js
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(404).json({ 
        message: "This email does not exist in our database. Please register first!" 
      });
    }

    // 3. Compare the typed password with the hashed password in the DB
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials / Wrong password" });
    }

    // 4. Generate a JWT Token 
    // Make sure you have JWT_SECRET in your .env file!
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || "your_fallback_secret", 
      { expiresIn: "1d" }
    );

    // 5. Success: Send back user info AND the token
    res.status(200).json({
      message: "Login successful",
      token: token, // Added token here
      user: {
        name: user.name,
        email: user.email,
        xp: user.xp,
        streak: user.streak,
        coins: user.coins
      }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};
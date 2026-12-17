const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken'); // 🔥 Added JWT
const User = require('./models/User'); 

dotenv.config();
const app = express();

// --- MIDDLEWARE ---
app.use(express.json()); 
app.use(cors()); 

// --- DATABASE CONNECTION ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch(err => console.log("❌ DB Connection Error:", err));

// --- REGISTRATION ROUTE ---
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const cleanEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists. Try logging in!" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ 
      name, 
      email: cleanEmail, 
      password: hashedPassword 
    });

    await newUser.save();
    res.status(201).json({ message: "Registration successful!", name: newUser.name });
  } catch (error) {
    console.error("Reg Error:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
});

// --- LOGIN ROUTE ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const cleanEmail = email.trim().toLowerCase();

    // 1. Find user and include password field
    const user = await User.findOne({ email: cleanEmail }).select("+password");

    if (!user) {
      return res.status(404).json({ message: "This email does not exist in our database. Please register first!" });
    }

    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials. Incorrect password." });
    }

    // 3. Generate JWT Token 🔥 (Matches your .env JWT_SECRET)
    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || 'fallbacksecret', 
      { expiresIn: '24h' }
    );

    // 4. Success: Send back user data AND the token
    res.status(200).json({ 
      message: "Login successful!", 
      token, // 🔥 Frontend needs this!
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
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
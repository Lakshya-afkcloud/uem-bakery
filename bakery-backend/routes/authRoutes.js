const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

// Register a new user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // 1. Validate input
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide all required fields"
      });
    }
    // 2. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }
    // 3. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // 4. Save user
    await User.create({
      name,
      email,
      password: hashedPassword
    });
    // 5. Respond
    res.status(201).json({
      message: "User registered successfully"
    });
  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;

// const express = require("express");

// const router = express.Router();

// router.post("/register", function (req, res) {
//   res.json({ message: "Register route working" });
// });

// module.exports = router;




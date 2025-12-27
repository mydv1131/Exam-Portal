const express = require('express');
const Usermodel = require('../models/Usermodel');
const router = express.Router();
const bcrypt = require('bcrypt');

// POST route to add a new user
router.post('/add', async (req, res) => {
    try {
        const { name, email, phone, password } = req.body;

        // Validate required fields
        if (!name || !email || !phone || !password ) {
            return res.status(400).json({ error: "All fields are required" });
        }

        // Check if user already exists
        const existingUser = await Usermodel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: "User with this email already exists" });
        }

        // Hash the password
       const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create the user
        const user = await Usermodel.create({
            name,
            email,
            phone,
            password: hashedPassword
        });

        res.status(201).json({
            success: true,
            data: user
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET route to fetch all users
router.get('/all', async (req, res) => {
    try {
        const users = await Usermodel.find();

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await Usermodel.findOne({ email })
    if (!user) {
      return res.status(400).json({ error: "User not found" })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" })
    }

    res.status(200).json({
      success: true,
      user
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})


// UPDATE user (all fields)
router.put("/update/:id", async (req, res) => {
  try {
    const { name, email, phone, password, isAdmin, isSupervisor } = req.body

    let updateData = {
      name,
      email,
      phone,
      isAdmin,
      isSupervisor
    }

    // 🔐 hash password only if provided
    if (password) {
      const salt = await bcrypt.genSalt(10)
      updateData.password = await bcrypt.hash(password, salt)
    }

    const user = await Usermodel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user
    })

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})



module.exports = router;
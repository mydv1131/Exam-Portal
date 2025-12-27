const express = require('express')
const Rexammodel = require('../models/Rexammodel')
const router = express.Router()

// ✅ REGISTER EXAM
router.post('/add', async (req, res) => {
  try {
    const { examid, userid } = req.body

    // validation
    if (!examid || !userid) {
      return res.status(400).json({ error: "Missing fields" })
    }

    // check duplicate
    const existingRegistration = await Rexammodel.findOne({
      Examid: examid,
      Userid: userid
    })

    if (existingRegistration) {
      return res.status(400).json({ error: "Already registered" })
    }

    // create entry
    await Rexammodel.create({
      Examid: examid,
      Userid: userid
    })

    res.status(201).json({
      success: true,
      message: "Exam registered successfully"
    })

  } catch (err) {
    res.status(500).json({
      error: "❎ Error occurred couldn't register",
      details: err.message
    })
  }
})

// ✅ ADMIN: VIEW ALL REGISTRATIONS
router.get('/all', async (req, res) => {
  try {
    const allreg = await Rexammodel.find()
    .populate("Examid", "examName examDate venue")
      .populate("Userid", "name email")
      


    res.status(200).json({
      success: true,
      count: allreg.length,
      data: allreg
    })

  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch registrations",
      details: error.message
    })
  }
})

module.exports = router
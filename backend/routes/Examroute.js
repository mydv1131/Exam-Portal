const express = require("express")
const router = express.Router()
const Exam = require("../models/Exammodel")

router.post("/add", async (req, res) => {
  try {
    const {
      examName,
      examInfo,
      examDate,
      examTime,
      venue,
      createdBy
    } = req.body

    if (!examName || !examInfo || !examDate || !examTime || !venue) {
      return res.status(400).json({
        success: false,
        error: "All fields are required"
      })
    }

    const exam = await Exam.create({
      examName,
      examInfo,
      examDate,
      examTime,
      venue,
      createdBy
    })

    res.status(201).json({
      success: true,
      message: "Exam created successfully"
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

/**
 * @route   GET /exam/all
 * @desc    Get all exams
 */
router.get("/all", async (req, res) => {
  try {
    const exams = await Exam.find().sort({ examDate: 1 })

    res.status(200).json({
      success: true,
      count: exams.length,
      exams
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

/**
 * @route   GET /exam/:id
 * @desc    Get single exam
 */
router.get("/:id", async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.id)

    if (!exam) {
      return res.status(404).json({
        success: false,
        error: "Exam not found"
      })
    }

    res.status(200).json({
      success: true,
      exam
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

/**
 * @route   PUT /exam/update/:id
 * @desc    Update exam
 */
router.put("/update/:id", async (req, res) => {
  try {
    const exam = await Exam.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!exam) {
      return res.status(404).json({
        success: false,
        error: "Exam not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Exam updated successfully",
      exam
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

/**
 * @route   DELETE /exam/delete/:id
 * @desc    Delete exam
 */
router.delete("/delete/:id", async (req, res) => {
  try {
    const exam = await Exam.findByIdAndDelete(req.params.id)

    if (!exam) {
      return res.status(404).json({
        success: false,
        error: "Exam not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Exam deleted successfully"
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
})

module.exports = router
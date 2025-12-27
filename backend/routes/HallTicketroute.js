const express = require('express')
const HallTicketmodel = require('../models/HallTicketmodel')
const router = express.Router()

// ✅ ADD HALL TICKET
router.post('/add', async (req, res) => {
  try {
    const { userid, examid, isValid } = req.body  // allow isValid on creation

    // validation
    if (!examid || !userid) {
      return res.status(400).json({ error: "Missing fields" })
    }

    // check if hall ticket already exists
    const existingTicket = await HallTicketmodel.findOne({
      UserId: userid,
      ExamId: examid
    })

    if (existingTicket) {
      return res.status(200).json({
        success: false,
        message: existingTicket.isValid 
          ? "Hall ticket already validated"
          : "Hall ticket already exists but not validated",
        data: existingTicket
      })
    }

    // create hall ticket
    const ticket = await HallTicketmodel.create({
      UserId: userid,
      ExamId: examid,
      isValid: isValid || false  // default false if not provided
    })

    res.status(201).json({
      success: true,
      message: "Hall ticket generated",
      data: ticket
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error occurred",
      details: error.message
    })
  }
})

// ✅ GET ALL HALL TICKETS (ADMIN)
router.get('/all', async (req, res) => {
  try {
    const response = await HallTicketmodel.find()
      .populate("UserId", "name email")
      .populate("ExamId", "examName examDate venue")

    if (response.length === 0) {
      return res.status(200).json({
        success: true,
        count: 0,
        data: []
      })
    }

    res.status(200).json({
      success: true,
      count: response.length,
      data: response
    })

  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch hall tickets",
      details: error.message
    })
  }
})

// ✅ UPDATE HALL TICKET STATUS (VALIDATE / CANCEL)
router.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { isValid } = req.body

    // validation
    if (typeof isValid !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isValid must be boolean"
      })
    }

    const updatedTicket = await HallTicketmodel.findByIdAndUpdate(
      id,
      { isValid: isValid },
      { new: true }
    )

    if (!updatedTicket) {
      return res.status(404).json({
        success: false,
        message: "Hall ticket not found"
      })
    }

    res.status(200).json({
      success: true,
      message: "Hall ticket status updated",
      data: updatedTicket
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update hall ticket",
      details: error.message
    })
  }
})

// GET /hallticket/check?userid=USERID&examid=EXAMID
// GET /hallticket/check/:id
router.get("/check/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Find hall ticket by its _id
    const ticket = await HallTicketmodel.findById(id)
      .populate("UserId", "name email")
      .populate("ExamId", "examName venue");

    if (!ticket) {
      return res.status(200).json({
        success: true,
        data: null,   // not found
        message: "Hall ticket not found"
      });
    }

    // Only return valid tickets
    if (!ticket.isValid) {
      return res.status(200).json({
        success: true,
        data: null,
        message: "Hall ticket is invalid"
      });
    }

    res.status(200).json({
      success: true,
      data: ticket
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
module.exports = router
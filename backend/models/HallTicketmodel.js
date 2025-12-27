const mongoose = require("mongoose")

const HallTicketSchema = new mongoose.Schema({
  UserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true   // ✅ FIXED
  },
  ExamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exam",
    required: true   // ✅ FIXED
  },
  isValid: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

module.exports = mongoose.model("HallTicket", HallTicketSchema)
const mongoose = require("mongoose")

const ExamSchema = new mongoose.Schema(
  {
    examName: {
      type: String,
      required: true,
      trim: true
    },

    examInfo: {
      type: String,
      required: true,
      trim: true
    },

    examDate: {
      type: Date,
      required: true
    },

    examTime: {
      type: String,
      required: true,
      trim: true
    },
    venue: {
      type: String,
      required: true,
      trim: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",           // 👈 must match User model name
      required: true
    }
  },
  {
    timestamps: true // 🔥 createdAt & updatedAt
  }
)

module.exports = mongoose.model("Exam", ExamSchema)
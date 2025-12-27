import { useLocation, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "axios"
import {motion} from 'motion/react'

export default function Updateexam(){
     const { state } = useLocation()
  const navigate = useNavigate()
  const storedExam = localStorage.getItem("examToUpdate")
  const exam = storedExam ? JSON.parse(storedExam) : null

  //using state to store exam details
  const [formData, setFormData] = useState({
    examName: exam.examName,
    examInfo: exam.examInfo,
    examDate: exam.examDate.slice(0,10),
    examTime: exam.examTime,
    venue: exam.venue
  })



  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    try {
      setLoading(true)
      await axios.put(
        `http://localhost:3000/exam/update/${exam._id}`,
        formData,
        { headers: { "Content-Type": "application/json" } }
      )
      setSuccess("Exam updated successfully")
      localStorage.removeItem("examToUpdate") // optional: clear after update
      navigate("/adminpanel")
    } catch (err) {
      setError(err.response?.data?.error || "Failed to update exam")
    } finally {
      setLoading(false)
    }
  }

  if (!exam) return null
     return (
    <motion.div
      style={{
        width: "600px",
        height: "500px",
        backgroundColor: "rgba(255,255,255,0.03)",
        borderRadius: "16px",
        padding: "24px",
        overflowY: "auto"
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration:3
      }}
    >
      <h4 className="text-white mb-4 text-center">Update Exam</h4>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label text-white">Exam Name</label>
          <input
            type="text"
            name="examName"
            className="form-control"
            value={formData.examName}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Exam Info</label>
          <textarea
            name="examInfo"
            className="form-control"
            rows="3"
            value={formData.examInfo}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Exam Date</label>
          <input
            type="date"
            name="examDate"
            className="form-control"
            value={formData.examDate}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label text-white">Exam Time</label>
          <input
            type="time"
            name="examTime"
            className="form-control"
            value={formData.examTime}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="form-label text-white">Venue</label>
          <input
            type="text"
            name="venue"
            className="form-control"
            value={formData.venue}
            onChange={handleChange}
          />
        </div>

        <motion.button
          type="submit"
          className="btn btn-outline-success w-100"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Exam"}
        </motion.button>

        {error && <p className="text-danger mt-3">{error}</p>}
        {success && <p className="text-success mt-3">{success}</p>}
      </form>
    </motion.div>
  )
}
import { useState, useEffect } from "react"
import axios from "axios"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function AddExam() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)

  const [formData, setFormData] = useState({
    examName: "",
    examInfo: "",
    examDate: "",
    examTime: "",
    venue: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  /* 🔐 ADMIN CHECK */
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      navigate("/")
      return
    }

    const parsedUser = JSON.parse(storedUser)

    if (!parsedUser.isAdmin) {
      navigate("/")
      return
    }

    setUser(parsedUser)
  }, [navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

const handleSubmit = async (e) => {
  e.preventDefault()
  setError("")
  setSuccess("")

  try {
    setLoading(true)

    // 🔥 convert time to string
    const formattedTime = String(formData.examTime)

    await axios.post(
      "http://localhost:3000/exam/add",
      {
        ...formData,
        examTime: formattedTime, // ✅ converted to string
        createdBy: user._id
      },
      {
        headers: { "Content-Type": "application/json" }
      }
    )

    setSuccess("Exam created successfully")
    alert("Exam Added")
    setFormData({
  examName: "",
  examInfo: "",
  examDate: "",
  examTime: "",
  venue: ""
})
  } catch (err) {
    setError(err.response?.data?.error || "Something went wrong")
  } finally {
    setLoading(false)
  }
}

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
    >
      <h4 className="text-white mb-4 text-center">Add New Exam</h4>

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
          {loading ? "Adding..." : "Add Exam"}
        </motion.button>

        {error && <p className="text-danger mt-3">{error}</p>}
        {success && <p className="text-success mt-3">{success}</p>}
      </form>
    </motion.div>
  )
}
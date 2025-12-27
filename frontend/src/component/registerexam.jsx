import { useState, useEffect } from "react"
import axios from "axios"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function registerexam() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [exams, setExams] = useState([])

  // 🔐 Auth check
  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (!storedUser) {
      navigate("/")
      return
    }

    const parsedUser = JSON.parse(storedUser)

    if (parsedUser.isAdmin || parsedUser.isSupervisor) {
      navigate("/")
      return
    }

    setUser(parsedUser)
  }, [navigate])

  // 📚 Fetch exams
  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await axios.get("http://localhost:3000/exam/all")
        setExams(response.data.exams || [])
      } catch (err) {
        console.error("❌ Failed to fetch exams")
      }
    }

    fetchExams()
  }, [])

  // 📝 Register exam
  const handleRegister = async (examId) => {
    if (!user?._id) {
      alert("❌ User not loaded yet")
      return
    }

    try {
      await axios.post(
        "http://localhost:3000/rx/add",
        {
          examid: examId,
          userid: user._id
        },
        {
          headers: { "Content-Type": "application/json" }
        }
      )

      alert("✅ Registered successfully")
    } catch (err) {
      alert(err.response?.data?.error || "❌ Registration failed")
    }
  }

  return (
    <div className="d-flex flex-wrap gap-4 p-4 justify-content-center">
      {exams.map((exam) => (
        <motion.div
          key={exam._id}
          className="card m-3 p-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          whileHover={{
            rotateY:360
          }}
          style={{
            width: "220px",
            minHeight: "260px",
            background: "rgba(0,0,0,0.25)",
            backdropFilter: "blur(12px)",
            borderRadius: "18px",
            padding: "20px",
            color: "#fff",
            boxShadow: "0 0 25px rgba(132, 0, 255, 0.45)"
          }}
        >
          <h5 className="mb-3">{exam.examName}</h5>
          <h6 className="mb-3">{exam.examInfo}</h6>

          <button
            className="btn btn-outline-warning mt-auto"
            onClick={() => handleRegister(exam._id)}
          >
            Register
          </button>
        </motion.div>
      ))}
    </div>
  )
}
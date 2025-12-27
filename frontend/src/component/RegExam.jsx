import { useState, useEffect } from "react"
import axios from "axios"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function RegExam() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [regexam, setRegexam] = useState([])
  const [error, setError] = useState("")

  // 🔐 AUTH GUARD
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      navigate("/")
      return
    }
    setUser(JSON.parse(storedUser))
  }, [navigate])

  // 📥 FETCH REGISTERED EXAMS
  useEffect(() => {
    const fetchRegisteredExams = async () => {
      try {
        const response = await axios.get("http://localhost:3000/rx/all")
        setRegexam(response.data.data)
      } catch (err) {
        console.error("❌ Error occurred", err)
        setError("Failed to load registered exams")
      }
    }
    fetchRegisteredExams()
  }, [])

  // 🧾 FILTER EXAMS BASED ON USER ROLE
  const visibleExams =
    user?.isAdmin || user?.isSupervisor
      ? regexam
      : regexam.filter(item => item.Userid?._id === user?._id)

  // ✅ FUNCTION TO VALIDATE HALL TICKET
  const validateHallTicket = async (item) => {
    try {
      // 1️⃣ Check if hall ticket exists for this user + exam
      const res = await axios.get(
        `http://localhost:3000/hallticket/check?userid=${item.Userid?._id}&examid=${item.Examid?._id}`
      )

      const existingTicket = res.data.data

      if (existingTicket) {
        if (existingTicket.isValid) {
          alert("✅ Hall ticket already validated")
          return
        } else {
          // Update existing ticket
          await axios.put(
            `http://localhost:3000/hallticket/update/${existingTicket._id}`,
            { isValid: true }
          )
          alert("✅ Hall ticket validated successfully")
          return
        }
      }

      // 2️⃣ If not exist → create hall ticket with isValid: true
      await axios.post("http://localhost:3000/hallticket/add", {
        userid: item.Userid?._id,
        examid: item.Examid?._id,
        isValid: true // ensure valid on creation
      })

      alert("✅ Hall ticket created & validated")
    } catch (err) {
      console.error("❌ Error validating hall ticket", err)
      alert("❌ Failed to validate hall ticket")
    }
  }

  return (
    <div className="d-flex flex-wrap gap-4 p-4 justify-content-center">

      {error && <p className="text-danger text-center w-100">{error}</p>}

      {visibleExams.length === 0 && !error && (
        <p className="text-center w-100">No registrations found</p>
      )}

      {visibleExams.map((item) => (
        <motion.div
          key={item._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div
            style={{
              width: "280px",
              background: "linear-gradient(135deg, #8000ff1d, #e100ff21)",
              borderRadius: "16px",
              padding: "16px",
              color: "#fff",
              boxShadow: "0 0 20px rgba(255, 255, 255, 0.45)",
            }}
          >
            <h5 className="mb-2">
              {item.Examid?.examName || "Exam not found"}
            </h5>

            <p className="mb-1">
              👤 Student: {item.Userid?.name || "N/A"}
            </p>

            <p className="mb-1">
              📧 Email: {item.Userid?.email || "N/A"}
            </p>

            <p className="mb-1">
              🏟 Venue: {item.Examid?.venue || "N/A"}
            </p>


            {/* 👮 ADMIN ONLY: Validate */}
            {user?.isAdmin && (
              <motion.button
                className="btn btn-outline-success my-3 w-100"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => validateHallTicket(item)}
              >
                Validate
              </motion.button>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
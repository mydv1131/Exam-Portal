import { useEffect, useState } from "react"
import axios from "axios"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function AllExams() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [exams, setExams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  /* 🔐 ADMIN CHECK */
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) return navigate("/")

    const parsedUser = JSON.parse(storedUser)
    if (!parsedUser.isAdmin) return navigate("/")

    setUser(parsedUser)
  }, [navigate])

  /* 📥 FETCH ALL EXAMS */
  useEffect(() => {
    fetchExams()
  }, [])

  const fetchExams = async () => {
    try {
      const res = await axios.get("http://localhost:3000/exam/all")
      setExams(res.data.exams)
    } catch (err) {
      setError("Failed to load exams")
    } finally {
      setLoading(false)
    }
  }

  /* ❌ DELETE EXAM */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this exam?")) return

    try {
      await axios.delete(`http://localhost:3000/exam/delete/${id}`)
      setExams(exams.filter((exam) => exam._id !== id))
    } catch (err) {
      alert("Failed to delete exam")
    }
  }

  const handleUpdate = (exam) => {
    console.log(exam)
    localStorage.setItem("examToUpdate", JSON.stringify(exam)) 
  navigate("/updateexam")
}
  if (loading) return <p className="text-white">Loading exams...</p>
  if (error) return <p className="text-danger">{error}</p>

  return (
    <motion.div
      style={{
        // width: "600px",
        // height: "500px",
        // backgroundColor: "rgba(255,255,255,0.03)",
        // borderRadius: "16px",
        // padding: "100px",
        overflowY: "auto"
      }}
      className="d-flex flex-wrap gap-4 p-4 justify-content-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {exams.length === 0 && (
        <p className="text-white text-center">No exams found</p>
      )}

      {exams.map((exam) => (
        <motion.div
          key={exam._id}
          className="card mb-3 p-3"
          style={{
            backgroundColor: "rgba(0, 0, 0, 1)",
            borderRadius: "12px",
            border: "1px solid rgba(128,2,255,0.3)",
            color:"#ffff"
          }}
          whileHover={{ scale: 1,
            // zIndex:2
          }}
          transition={{duration:0.5}}
        >
          <h6 className="text-white">{exam.examName}</h6>
          <p className="mb-1" style={{ whiteSpace: "pre-line" }}>{exam.examInfo}</p>
          <small className="text-secondary">
            📅 {new Date(exam.examDate).toLocaleDateString()} | ⏰ {exam.examTime}
          </small>
          <p className="text-secondary">📍 {exam.venue}</p>

          <div className="d-flex gap-2 mt-2">
            <button
              className="btn btn-sm btn-outline-warning"
              onClick={() => handleUpdate(exam)}
            >
              Update
            </button>

            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => handleDelete(exam._id)}
            >
              Delete
            </button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
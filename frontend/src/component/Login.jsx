import { motion } from "motion/react"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export default function CreateAccount() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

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

    if (!formData.name||!formData.email || !formData.password || !formData.phone) {
      setError("Email, phone and password are required")
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:3000/user/add",
        formData,
        { headers: { "Content-Type": "application/json" } }
      )
      setSuccess("Account created successfully!");
      console.log(response.data)
      navigate("/login")   // redirect after success
    
    } catch (err) {
        console.log(err.response?.data) 
      setError(err.response?.data?.error || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <motion.div
        className="card mx-auto p-4 text-white mt-5"
        style={{
          maxWidth: "400px",
          backgroundColor: "transparent",
          boxShadow: "0px 2px 10px rgba(255, 0, 0, 0.73)"
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h3
          className="text-center mb-4"
          style={{
            color: "#ff3b3b",
            textShadow: `
              0 0 5px rgba(255, 0, 0, 0.08),
              0 0 10px rgba(255, 0, 0, 0.28),
              0 0 20px rgba(255, 0, 0, 1)
            `
          }}
        >
          Create Account
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input
              type="text"
              name="phone"
              className="form-control"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-outline-danger w-100"
            type="submit"
          >
            {loading ? "Creating..." : "🛠️ Create Account"}
          </motion.button>

          {error && <p className="text-danger mt-3">{error}</p>}
          {success && <p className="text-success mt-3">{success}</p>}
        </form>
      </motion.div>
    </div>
  )
}
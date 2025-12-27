import { motion } from "motion/react"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (!formData.email || !formData.password) {
      setError("Email and password are required")
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        "http://localhost:3000/user/login",
        formData,
        { headers: { "Content-Type": "application/json" } }
      )

      console.log("Login response:", response.data)

      // Store logged-in user
      localStorage.setItem("user", JSON.stringify(response.data.user))
      if (response.data.user.isAdmin) {
  navigate("/adminpanel")
  window.location.reload()
} else if (response.data.user.isSupervisor){
navigate('/Supervisor')
 window.location.reload()
}else {
  navigate("/Dashboard")
   window.location.reload()
}
      
    } catch (err) {
      console.log(err.response?.data)
      setError(err.response?.data?.error || "Invalid credentials")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <motion.div
        className="card p-4 text-white"
        style={{
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "transparent",
          boxShadow: "0px 2px 10px rgba(255, 0, 0, 0.73)"
        }}
        initial={{ opacity: 0, y: 40 }}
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
          Login
        </h3>

        <form onSubmit={handleSubmit}>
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
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </motion.button>

          {error && <p className="text-danger mt-3">{error}</p>}
        </form>
      </motion.div>
    </div>
  )
}
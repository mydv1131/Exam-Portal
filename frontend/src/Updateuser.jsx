import { useState, useEffect } from "react"
import axios from "axios"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"

export default function UpdateUser() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    isAdmin: false,
    isSupervisor: false
  })

  const [userId, setUserId] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // 🔹 Load user from localStorage
  useEffect(() => {
  const storedUser = localStorage.getItem("editUser")

  // 🔐 Block direct access
  if (!storedUser) {
    navigate("/adminpanel")
    return
  }

  let parsedUser
  try {
    parsedUser = JSON.parse(storedUser)
  } catch (err) {
    localStorage.removeItem("editUser")
    navigate("/adminpanel")
    return
  }

  // ✅ Save ID for update API
  setUserId(parsedUser._id)

  // ✅ Preload ALL editable fields
  setFormData({
    name: parsedUser.name || "",
    email: parsedUser.email || "",
    phone: parsedUser.phone || "",
    password: "",                // ⚠️ keep empty, update only if user types
    isAdmin: parsedUser.isAdmin === true,
    isSupervisor: parsedUser.isSupervisor === true,
  })
}, [navigate])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    try {
      await axios.put(
        `http://localhost:3000/user/update/${userId}`,
        formData,{ headers: { "Content-Type": "application/json" } }
      )

      setSuccess("✅ User updated successfully")

      // cleanup
      localStorage.removeItem("editUser")

      setTimeout(() => navigate("/adminpanel"), 1500)
    } catch (err) {
      setError(err.response?.data?.error || "❌ Update failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      className="mx-auto mt-5"
      style={{
        maxWidth: "480px",
        padding: "24px",
        borderRadius: "16px",
        background: "linear-gradient(135deg,#7f00ff,#e100ff)",
        boxShadow: "0 0 25px rgba(225,0,255,0.5)"
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h4 className="text-white text-center mb-4">Update User</h4>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control mb-3"
          placeholder="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          placeholder="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="New Password (leave empty to keep same)"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        {/* ROLES */}
        <div className="form-check text-white mb-2">
          <input
            type="checkbox"
            className="form-check-input"
            name="isAdmin"
            checked={formData.isAdmin}
            onChange={handleChange}
          />
          <label className="form-check-label">Admin</label>
        </div>

        <div className="form-check text-white mb-3">
          <input
            type="checkbox"
            className="form-check-input"
            name="isSupervisor"
            checked={formData.isSupervisor}
            onChange={handleChange}
          />
          <label className="form-check-label">Supervisor</label>
        </div>

        <motion.button
          type="submit"
          className="btn btn-dark w-100"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update User"}
        </motion.button>

        {error && <p className="text-danger mt-3">{error}</p>}
        {success && <p className="text-success mt-3">{success}</p>}
      </form>
    </motion.div>
  )
}
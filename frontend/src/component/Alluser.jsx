import { useState, useEffect } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { motion } from "motion/react"

export default function Alluser() {
  const navigate = useNavigate()

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  // 🔐 Admin check
  useEffect(() => {
    const storedUser = localStorage.getItem("user")

    if (!storedUser) {
      navigate("/")
      return
    }

    const parsedUser = JSON.parse(storedUser)

    if (!parsedUser.isAdmin) {
      localStorage.removeItem("user")
      navigate("/")
      return
    }

    fetchAllUsers()
  }, [navigate])

  // 🔹 Fetch users
  const fetchAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:3000/user/all")
      setUsers(res.data.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  // ✏️ Edit user
  const handleEdit = (user) => {
    localStorage.setItem("editUser", JSON.stringify(user))
    navigate("/updateuser")
  }

  if (loading) {
    return <h3 className="text-center mt-5 text-white">Loading...</h3>
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center text-white mb-4">All Users (Admin)</h2>

      <div className="row g-5 justify-content-center">
        {users.map((u) => (
          <div className="col-md-4 col-lg-3" key={u._id}>
            <motion.div
              whileHover={{ scale: 1.05, zIndex: 10, boxShadow: "0 0 25px rgba(255, 0, 0, 0.3)",
                background: "linear-gradient(135deg,  #000000ff, #8400ffff)",
                rotate: 2
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                background: "linear-gradient(135deg, #8400ffff, #000000ff)",
                borderRadius: "18px",
                padding: "18px",
                color: "#fff",
                boxShadow: "0 0 25px rgba(0, 0, 0, 0.46)",
                cursor: "pointer",
                width:"200px"
              }}
              className="mx-4 p-3"
            >
              <h5 className="mb-2">{u.name}</h5>

              <p className="mb-1" style={{ fontSize: "14px" }}>
                Email: {u.email}
              </p>

              <p className="mb-1" style={{ fontSize: "14px" }}>
              Phone: {u.phone}
              </p>

              <span
                style={{
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "10px",
                  background: u.isAdmin
                    ? "rgba(0,0,0,0.35)"
                    : "rgba(255,255,255,0.25)"
                }}
              >
                {u.isAdmin ? "Admin" : u.isSupervisor ? "Supervisor" : "User"}
              </span>
<br />
              <motion.button
                className="btn btn-sm mt-3"
                whileHover={{ scale: 1.05,
                  background: "linear-gradient(135deg,  #000000ff, #00a2ffff)",
                  borderRadius: "18px",
                }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation()
                  handleEdit(u)
                }}
                style={{
                background: "linear-gradient(135deg, #0a4668ff, #39183dff)",
                borderRadius: "18px",
                // padding: "18px",
                color: "#fff",
                // boxShadow: "0 0 25px rgba(255, 255, 255, 0.46)",
                // cursor: "pointer",
                // width:"200px"
              }}
              >
                Edit User
              </motion.button>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  )
}
import { NavLink, useNavigate } from "react-router-dom"
import { motion } from "motion/react"
import { useEffect, useState } from "react"

export default function Navbar() {
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  // 🔹 Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    
    // setTimeout(()=>{
    //   window.location.reload()
    // },1000)
  }, [])

  // useEffect(()=>{
  //     window.location.reload()
  // },[0]) 

  // 🔹 Logout handler
  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
    navigate("/")
    window.location.reload()
  }

  return (
    <motion.nav
      className="navbar navbar-expand-lg navbar-dark fixed-top mt-2 mx-3"
      style={{
        boxShadow: "0 0 20px rgba(128, 2, 255, 0.6)",
        borderRadius: "2rem",
        backgroundColor: "#121212"
      }}
    >
      <div className="container-fluid">

        {/* 🔹 BRAND */}
        <NavLink to="/" className="navbar-brand d-flex align-items-center">
          <motion.img
            src="../src/assets/react.svg"
            alt="Logo"
            width="30"
            height="30"
            className="me-2"
            animate={{ rotate: [0, 360] }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: "linear"
            }}
          />
          {user ? (
            <h6 className="mb-0 text-warning">Welcome, {user.name}</h6>
          ) : (
            <h5 className="mb-0 text-info">X Secure</h5>
          )}
        </NavLink>

        {/* 🔹 NAV LINKS */}
        <div className="collapse navbar-collapse show">
          <div className="navbar-nav ms-auto gap-3 align-items-center">

            {/* Home (only when NOT logged in) */}
            {!user && (
  <NavLink
    to="/"
    className={({ isActive }) =>
      `nav-link d-flex align-items-center gap-2 ${isActive ? "fw-bold text-info" : "text-light"}`
    }
  >
    {/* SVG Icon with fixed size and alignment */}
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth="1.5" 
      stroke="currentColor" 
      style={{ width: "20px", height: "20px" }} // Controlled size
    >
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" 
      />
    </svg>
    
    <span>Home</span>
  </NavLink>
)}

            {/* Admin Panel */}
            {user?.isAdmin && (
              <NavLink
                to="/adminpanel"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "fw-bold text-info" : "text-light"}`
                }
              >
                Admin Panel
              </NavLink>
            )}

            {/* Supervisor Panel */}
            {user?.isSupervisor && (
              <NavLink
                to="/Supervisor"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "fw-bold text-info" : "text-light"}`
                }
              >
                Supervisor Panel
              </NavLink>
            )}

            {/* Student Panel */}
            {user && !user?.isAdmin && !user?.isSupervisor && (
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "fw-bold text-info" : "text-light"}`
                }
              >
                Student Panel
              </NavLink>
            )}

            {/* About */}
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-link ${isActive ? "fw-bold text-info" : "text-light"}`
              }
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style={{ width: "20px", height: "20px" }}  className="m-1">
  <path fillRule="evenodd" d="M1 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V6Zm4 1.5a2 2 0 1 1 4 0 2 2 0 0 1-4 0Zm2 3a4 4 0 0 0-3.665 2.395.75.75 0 0 0 .416 1A8.98 8.98 0 0 0 7 14.5a8.98 8.98 0 0 0 3.249-.604.75.75 0 0 0 .416-1.001A4.001 4.001 0 0 0 7 10.5Zm5-3.75a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Zm0 6.5a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Zm.75-4a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5h-2.5Z" clipRule="evenodd" />
</svg>

              About
            </NavLink>

            {/* Contact */}
            {/* <NavLink
              to="/contact"
              className={({ isActive }) =>
                `nav-link ${isActive ? "fw-bold text-info" : "text-light"}`
              }
            >
              Contact Us
            </NavLink> */}

            {/* Logout */}
            {user && (
              <motion.button
                className="btn btn-outline-warning ms-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
              >
                Logout
              </motion.button>
            )}

          </div>
        </div>
      </div>
    </motion.nav>
  )
}
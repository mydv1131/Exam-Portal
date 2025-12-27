import { useState } from "react"
import { motion } from "motion/react"
import AlluserComp from "./Alluser"
import AddExam from "./AddExam"
import AllExam from "./Allexam"
import Regexam from "./RegExam"
import HallTicket from "./HallTicket"

export default function AdminDashboard() {
  const [activeComponent, setActiveComponent] = useState("users")

  const menu = [
    { id: "users", label: "All Users" },
    { id: "addexam", label: "Add Exam" },
    { id: "allexam", label: "All Exams" },
    { id: "rexam", label: "Registrations" },
    {id: "ticket", label:"Hall Tickets"}
  ]

  const renderComponent = () => {
    switch (activeComponent) {
      case "users":
        return <AlluserComp />
      case "addexam":
        return <AddExam />
      case "allexam":
        return <AllExam />
      case "rexam":
        return <Regexam />
      case "ticket":
        return <HallTicket />
      default:
        return null
    }
  }

  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-transparent">

        {/* 🔹 SIDEBAR */}
        <motion.div
          className="d-flex gap-3 fixed-top"
           initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 85 }}
        >

          {menu.map(item => (
            <motion.button
              key={item.id}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveComponent(item.id)}
              className="btn text-start mb-3"
              style={{
                color: activeComponent === item.id ? "#000000ff" : "#aaa",
                background:
                  activeComponent === item.id
                    ? "linear-gradient(135deg, #7f00ff, #e100ff)"
                    : "transparent",
                borderRadius: "12px",
                padding: "12px 16px",
                border: "none",
                boxShadow:
                  activeComponent === item.id
                    ? "0 0 18px rgba(225,0,255,0.5)"
                    : "none"
              }}
            >
              {item.label}
            </motion.button>
          ))}
        </motion.div>

        {/* 🔹 CONTENT AREA */}
        <div className="flex-grow-1 d-flex justify-content-center align-items-center">

          <motion.div>
            {renderComponent()}
          </motion.div>

        </div>
    </div>
  )
}
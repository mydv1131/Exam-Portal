import { useState } from "react"
import { motion } from "motion/react"
import Register from './registerexam'
import RegExam from './RegExam'
import HallTicket from "./HallTicket"
export default function StudentDashboard() {

  const [activebutton, setactivebutton] = useState("allexam")

  const buttonmenu = [
    { id: "allexam", label: "All Exams" },
    { id: "reg", label: "Registered Exams" },
    {id:"ticket",label:"Hall Ticket"}
  ]


  const renderfile = () => {
      switch (activebutton) {
        case "allexam":
          return <Register />
          case "reg":
          return <RegExam/>
           case "ticket":
          return <HallTicket/>
        default:
          return null
      }
    }
  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-transparent">

      <motion.div
        className="d-flex gap-3 fixed-top"
        initial={{ opacity: 0, y: 0 }}
        animate={{ opacity: 1, y: 85 }}
        
      >
        {buttonmenu.map(item => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.05
            }}
            whileTap={{ scale: 0.95
            }}
            transition={{duration:1}}
            
            onClick={() => setactivebutton(item.id)}
            className="btn"
            style={{
              color: activebutton === item.id ? "#fff" : "#aaa",
              background:
                activebutton === item.id
                  ? "linear-gradient(135deg, #7f00ff, #e100ff)"
                  : "rgba(255,255,255,0.08)",
              borderRadius: "12px",
              padding: "12px 18px",
              border: "none",
              boxShadow:
                activebutton === item.id
                  ? "0 0 18px rgba(225,0,255,0.5)"
                  : "none"
            }}
          >
            {item.label}
          </motion.button>
        ))}
      </motion.div>
      <motion.div>
        {renderfile()}
      </motion.div>
    </div>
  )
}
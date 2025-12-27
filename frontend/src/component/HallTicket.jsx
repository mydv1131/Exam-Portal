import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { motion } from "motion/react"
import jsPDF from "jspdf"
import QRCode from "qrcode"

export default function HallTicket() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [tickets, setTickets] = useState([])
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

  // 📥 FETCH HALL TICKETS
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await axios.get("http://localhost:3000/hallticket/all")
        setTickets(res.data.data)
      } catch {
        setError("Failed to load hall tickets")
      }
    }
    fetchTickets()
  }, [])

  // 🧾 FILTER USING USER ID
  const visibleTickets =
    user?.isAdmin || user?.isSupervisor
      ? tickets
      : tickets.filter(
          t => t.UserId && t.UserId._id === user._id
        )

  // 🔄 UPDATE STATUS (ADMIN ONLY)
  const updateStatus = async (ticket) => {
    try {
      const newStatus = false

      await axios.put(
        `http://localhost:3000/hallticket/update/${ticket._id}`,
        { isValid: newStatus }
      )

      setTickets(prev =>
        prev.map(t =>
          t._id === ticket._id
            ? { ...t, isValid: newStatus }
            : t
        )
      )
    } catch {
      alert("Failed to update status")
    }
  }

  // 📄 DOWNLOAD PDF (WITH QR CODE)
  const downloadPDF = async (ticket) => {
    const doc = new jsPDF()

    // Generate QR as base64
    const qrDataUrl = await QRCode.toDataURL(ticket._id)

    doc.setFontSize(18)
    doc.text("Hall Ticket", 75, 20)

    doc.setFontSize(12)
    doc.text(`Hall Ticket ID: ${ticket._id}`, 20, 40)
    doc.text(`Exam Name: ${ticket.ExamId?.examName}`, 20, 50)
    doc.text(`Student Name: ${ticket.UserId?.name}`, 20, 60)
    doc.text(`Email: ${ticket.UserId?.email}`, 20, 70)
    doc.text(`Venue: ${ticket.ExamId?.venue}`, 20, 80)
    doc.text(`Status: ${ticket.isValid ? "Valid" : "Invalid"}`, 20, 90)

    // 🧾 QR LABEL
    doc.text("Scan for Hall Ticket ID", 150, 40)

    // 🟩 ADD QR IMAGE
    doc.addImage(qrDataUrl, "PNG", 145, 45, 40, 40)

    doc.text(
      "Note: This hall ticket must be presented at the exam center.",
      20,
      115
    )

    doc.save(`HallTicket_${ticket._id}.pdf`)
  }

  return (
    <div className="container py-4">
      <h3 className="text-center mb-4">🎫 Hall Tickets</h3>

      {error && <p className="text-danger text-center">{error}</p>}

      {visibleTickets.length === 0 && (
        <p className="text-center text-muted">
          No hall tickets available
        </p>
      )}

      <div className="d-flex flex-wrap justify-content-center gap-4">
        {visibleTickets.map(ticket => (
          <motion.div
            key={ticket._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              width: "300px",
              background: "linear-gradient(135deg, #8000ff1d, #e100ff21)",
              borderRadius: "16px",
              padding: "16px",
              color: "#fff",
              boxShadow: "0 0 20px rgba(255,255,255,0.3)",
            }}
          >
            <h6 className="mb-2">Hall Ticket ID:</h6>
            <p className="small">{ticket._id}</p>

            <h5 className="mb-2">{ticket.ExamId?.examName}</h5>

            <p className="mb-1">
              <strong>Name:</strong> {ticket.UserId?.name}
            </p>

            <p className="mb-1">
              <strong>Email:</strong> {ticket.UserId?.email}
            </p>

            <p className="mb-1">
              <strong>Venue:</strong> {ticket.ExamId?.venue}
            </p>

            <p className="mb-2">
              <strong>Status:</strong>{" "}
              {ticket.isValid ? "✅ Valid" : "❌ Invalid"}
            </p>

            {/* 📄 PDF DOWNLOAD */}
            <motion.button
              className="btn btn-success w-100 mb-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => downloadPDF(ticket)}
            >
              📄 Download PDF
            </motion.button>

            {/* ❌ ADMIN CANCEL ONLY */}
            {(user?.isAdmin) && (
              <motion.button
                className="btn btn-warning w-100"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => updateStatus(ticket)}
              >
                Cancel
              </motion.button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
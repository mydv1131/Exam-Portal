import { useState, useEffect } from "react"
import axios from "axios"
import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"
import { Html5QrcodeScanner } from "html5-qrcode"   // ✅ ADD

export default function SupervisorDashboard() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [hallTicketId, setHallTicketId] = useState("")
  const [verifiedEntries, setVerifiedEntries] = useState([])
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [showScanner, setShowScanner] = useState(false) // ✅ ADD

  // 🔐 AUTH GUARD
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (!storedUser) {
      navigate("/")
      return
    }
    const parsedUser = JSON.parse(storedUser)
    if (!parsedUser.isSupervisor) {
      navigate("/")
      return
    }
    setUser(parsedUser)
  }, [navigate])

  // 📥 FETCH VERIFIED ENTRIES
  const fetchVerifiedEntries = async () => {
    try {
      const res = await axios.get("http://localhost:3000/verification/all")
      setVerifiedEntries(res.data.data)
    } catch {
      setError("Failed to load verified entries")
    }
  }

  useEffect(() => {
    fetchVerifiedEntries()
  }, [])

  // ✅ HANDLE VERIFY (UNCHANGED)
  const handleVerify = async () => {
    if (!hallTicketId.trim()) {
      setMessage("Please enter a Hall Ticket ID")
      return
    }

    try {
      const hallRes = await axios.get(
        `http://localhost:3000/hallticket/check/${hallTicketId}`
      )
      const hallTicket = hallRes.data

      if (!hallTicket?.data?.isValid) {
        setMessage("Hall Ticket not valid ❌")
        return
      }

      const response = await axios.post("http://localhost:3000/verification/add", {
        userid: hallTicket.data.UserId?._id,
        examid: hallTicket.data.ExamId?._id,
        hallticket: hallTicket.data._id,
        isverified: true
      })
      setMessage(response.data.message)
      setHallTicketId("")
      fetchVerifiedEntries()

    } catch (err) {
      console.error(err)
      setMessage("Error with hall ticket"+" "+"Either it doesn't exist "+" or Server Error")
    }
  }

  // 📷 QR SCANNER EFFECT (NEW, SAFE)
  useEffect(() => {
    if (!showScanner) return

    const scanner = new Html5QrcodeScanner(
      "qr-reader",
      { fps: 10, qrbox: 250 },
      false
    )

    scanner.render(
      (decodedText) => {
        setHallTicketId(decodedText) // ✅ Fill input
        setShowScanner(false)
        scanner.clear()
      },
      (error) => {
        console.warn(error)
      }
    )

    return () => {
      scanner.clear().catch(() => {})
    }
  }, [showScanner])

  return (
    <div className="container py-4">
      <h3 className="text-center mb-4">🛡 Supervisor Dashboard</h3>

      {/* VERIFICATION FORM */}
      <div className="card mb-4 shadow p-4">
        <h5>Verify Student by Hall Ticket ID</h5>

        <div className="d-flex gap-2 mt-2">
          <input
            type="text"
            placeholder="Enter Hall Ticket ID"
            className="form-control"
            value={hallTicketId}
            onChange={e => setHallTicketId(e.target.value)}
          />

          <button className="btn btn-primary" onClick={handleVerify}>
            Verify
          </button>

          {/* 📷 SCAN BUTTON */}
          <button
            className="btn btn-dark"
            style={{
              width:"fit-content"
            }}
            onClick={() => setShowScanner(prev => !prev)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z" />
  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z" />
</svg>
Scan
          </button>
        </div>

        {message && <p className="mt-2 text-success">{message}</p>}
      </div>






{/* QR SCANNER UI */}
{showScanner && (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.25 }}
    style={{
      position: "fixed",
      inset: 0,                // 🔑 removes layout impact
      zIndex: 9999,
      pointerEvents: "none"    // 🔑 page below stays stable
    }}
  >
    <div
      style={{
        position: "absolute",
        right: "30px",
        top: "80px",
        background: "#000000ff",
        padding: "12px",
        borderRadius: "16px",
        boxShadow: "0 0 30px rgba(136, 0, 255, 0.7)",
        pointerEvents: "auto"   // 🔑 scanner still clickable
      }}
    >
      <div
        id="qr-reader"
        style={{
          width: "150px",
          height: "200px",
          borderRadius: "12px",
          overflow: "hidden"
        }}
      />
    </div>
  </motion.div>
)}








      {/* VERIFIED ENTRIES */}
      <h5 className="mb-3">Verified Entries</h5>
      {error && <p className="text-danger">{error}</p>}

      <div className="d-flex flex-wrap gap-3">
        {verifiedEntries.map(entry => (
          <motion.div
            key={entry._id}
            className="card p-3 shadow"
            style={{ width: "250px", borderRadius: "12px" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p><strong>Student:</strong> {entry.UserId?.name}</p>
            <p><strong>Email:</strong> {entry.UserId?.email}</p>
            <p><strong>Exam:</strong> {entry.ExamId?.examName}</p>
            <p><strong>Status:</strong> ✅ Verified</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
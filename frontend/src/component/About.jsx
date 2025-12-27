import { motion } from "motion/react"

export default function About() {
  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
      <motion.div
        className="card p-5 text-white text-center"
        style={{
          maxWidth: "700px",
          width: "100%",
          backgroundColor: "transparent",
          borderRadius: "2rem",
          boxShadow: "0 0 30px rgba(128, 2, 255, 0.6)"
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2
          className="mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            color: "#b266ff",
            textShadow: "0 0 10px rgba(178, 102, 255, 0.8)"
          }}
        >
          About Us
        </motion.h2>

        <motion.p
          className="lead"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          𝒲𝒽ℯ𝓇ℯ 𝒫𝓇ℯ𝓅𝒶𝓇𝒶𝓉𝒾ℴ𝓃 ℳℯℯ𝓉𝓈 ℐ𝓃𝓉ℯℊ𝓇𝒾𝓉𝓎
        </motion.p>

        <motion.p
          className="mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          𝚇 𝚂𝚎𝚌𝚞𝚛𝚎 𝚒𝚜 𝚝𝚑𝚎 𝚜𝚒𝚕𝚎𝚗𝚝 𝚐𝚞𝚊𝚛𝚍𝚒𝚊𝚗 𝚘𝚏 𝚝𝚑𝚎 𝚎𝚡𝚊𝚖 𝚑𝚊𝚕𝚕.
        </motion.p>

        <motion.div
          className="d-flex justify-content-center gap-3 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="badge bg-primary px-3 py-2">Secure</span>
          <span className="badge bg-success px-3 py-2">Safe</span>
          {/* <span className="badge bg-warning text-dark px-3 py-2">??</span>
          <span className="badge bg-danger px-3 py-2">Bootstrap</span> */}
        </motion.div>
      </motion.div>
    </div>
  )
}
import {motion} from 'motion/react'
import { Link, NavLink } from "react-router-dom"

export default function Home() {
  const MotionLink = motion(Link)

  return (
    <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
       <motion.div
        className="card p-5 text-white text-center"
        style={{
          // maxWidth: "700px",
          width: "100%",
          backgroundColor: "transparent",
          // borderRadius: "2rem",
          // boxShadow: "0 0 30px rgba(128, 2, 255, 0.6)"
        }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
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
         𝒳 𝒮𝑒𝒸𝓊𝓇𝑒
        </motion.h2>

     
      <motion.div
          className="d-flex justify-content-center gap-3 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
           <MotionLink
        to="/createaccount"
        initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        
        style={{
          display: "inline-block",
          marginTop: "20px",
          textDecoration: "none",
          fontSize: "18px"
        }}

        className='btn btn-outline-warning'
      >

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"className="m-1" style={{ width: "20px", height: "20px" }}>
  <path d="m2.695 14.762-1.262 3.155a.5.5 0 0 0 .65.65l3.155-1.262a4 4 0 0 0 1.343-.886L17.5 5.501a2.121 2.121 0 0 0-3-3L3.58 13.419a4 4 0 0 0-.885 1.343Z" />
</svg>

       𝒮𝒾𝑔𝓃 𝒰𝓅
      </MotionLink>
      <MotionLink
        to="/login"
        initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration:0.4}}
        style={{
          display: "inline-block",
          marginTop: "20px",
          textDecoration: "none",
          fontSize: "18px"
        }}

        className='btn btn-outline-success'
      >

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="m-1" style={{ width: "20px", height: "20px" }}>
  <path fillRule="evenodd" d="M8 7a5 5 0 1 1 3.61 4.804l-1.903 1.903A1 1 0 0 1 9 14H8v1a1 1 0 0 1-1 1H6v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 1 .293-.707L8.196 8.39A5.002 5.002 0 0 1 8 7Zm5-3a.75.75 0 0 0 0 1.5A1.5 1.5 0 0 1 14.5 7 .75.75 0 0 0 16 7a3 3 0 0 0-3-3Z" clipRule="evenodd" />
</svg>


        𝐿𝑜𝑔𝒾𝓃
      </MotionLink>
        </motion.div>
      </motion.div>
      
    </div>
  )
}
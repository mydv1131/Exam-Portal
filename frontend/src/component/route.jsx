import { Routes, Route } from "react-router-dom"
import Navbar from "./Navbar"
import Home from "./Home"
import CreateAccount from "./Login"
import LoginPage from './Loginpage'
import AboutPage from './About'
import AdminPanel from './AdminDashboard'
import UpdateExamComp from './Updateexam'
import StudentDashboard from "./StudentDashboard"
import UpdateUserComp from "../Updateuser"
import HallTicket from "./HallTicket"
import SupervisorDashboard from "./SupervisorDashboard"
export default function route() { 
  return (
    <>
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/createaccount" element={<CreateAccount />} />
        <Route path="/login" element={<LoginPage/>}/>
        <Route path="/about" element={<AboutPage/>}/>
        <Route path="/adminpanel" element={<AdminPanel/>}/>
        <Route path="/updateexam" element={<UpdateExamComp/>}/>
        <Route path="/Dashboard" element={<StudentDashboard/>}/>
        <Route path="/updateuser" element={<UpdateUserComp/>}/>
        <Route path="/Hallticket" element={<HallTicket/>}/>
        <Route path="/Supervisor" element={<SupervisorDashboard/>}/>
      </Routes>
    </>
  )
}
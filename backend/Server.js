const express = require('express')
const connectDb = require('./config/db')

const UserRoute = require('./routes/Userroute')
const ExamRoute = require("./routes/Examroute")

const RegExam = require("./routes/Rexamroute")

const HallTicket = require('./routes/HallTicketroute')
const VerificationsRoute = require('./routes/Verifyroute')


const cors = require('cors');

const app = express()

//using express.json
app.use(express.json())
app.use(cors());
app.use(express.urlencoded({extended:true}))

app.use('/user',UserRoute)
app.use("/exam", ExamRoute)
app.use('/rx',RegExam)
app.use('/hallticket',HallTicket)
app.use('/verification',VerificationsRoute)
//connect to database
connectDb()
  .then(() => {
    app.listen(3000, () => {
      console.log('Server running on http://localhost:3000');
    });
  })
  .catch(err => console.error('DB connection error:', err));





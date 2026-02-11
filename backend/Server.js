const express = require('express');
const cors = require('cors');
const connectDb = require('./config/db');

// Import Routes
const UserRoute = require('./routes/Userroute');
const ExamRoute = require("./routes/Examroute");
const RegExam = require("./routes/Rexamroute");
const HallTicket = require('./routes/HallTicketroute');
const VerificationsRoute = require('./routes/Verifyroute');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Health Check Route (Good for monitoring if the server is alive)
app.get('/', (req, res) => {
  res.status(200).send('Exam Portal Backend is Running');
});

// Use Routes
app.use('/user', UserRoute);
app.use("/exam", ExamRoute);
app.use('/rx', RegExam);
app.use('/hallticket', HallTicket);
app.use('/verification', VerificationsRoute);

// Define Port (Render provides the port via process.env.PORT)
const PORT = process.env.PORT || 3000;

// Connect to Database and Start Server
connectDb()
  .then(() => {
    app.listen(PORT, () => {
      // Don't hardcode "localhost" in logs, as it runs on a remote server in production
      console.log(`Server is successfully running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('DB connection error:', err);
    process.exit(1); // Exit the process if the database connection fails
  });

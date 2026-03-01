const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const express = require('express');
const cors = require('cors');
const Db = require('./config/db')
const authRoute = require("./routes/authRoutes")
const dashboardRoute = require("./routes/dashboardRoutes");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

require("dotenv").config()
const cookieParser = require("cookie-parser")
const app = express();
const PORT = 3000 || process.env.PORT;
app.use(cors())
app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
Db();
app.use(cookieParser());
// app.get('/*', (req, res, next) => {
//     res.send('Sorry! page is not found');
// }
app.use("/api/auth", authRoute)
// Dashboard / role-based routes
app.use("/api/dashboard", dashboardRoute);
app.use("/api/patients", patientRoutes);
app.use("/api/appointments", appointmentRoutes);

app.listen(PORT, () => {
    console.log(`server is running, on port : ${PORT}`)
})
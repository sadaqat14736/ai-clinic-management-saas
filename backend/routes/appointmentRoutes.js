const express = require("express");
const router = express.Router();
const auth = require("../middlewere/authMiddleware");
const authorize = require("../middlewere/roleMiddleware");
const { getAppointments, addAppointment, updateAppointment } = require("../controllers/appointmentController");

// Receptionist + Doctor can access
router.get("/", auth, authorize("receptionist", "doctor", "admin"), getAppointments);
router.post("/", auth, authorize("receptionist", "admin"), addAppointment);
router.put("/:id", auth, authorize("receptionist", "doctor", "admin"), updateAppointment);

module.exports = router;
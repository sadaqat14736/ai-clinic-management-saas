const express = require("express");
const router = express.Router();
const auth = require("../middlewere/authMiddleware");
const authorize = require("../middlewere/roleMiddleware");

// Only Admin
router.get("/admin-dashboard", auth, authorize("admin"), (req, res) => {
  res.send({ message: "Welcome Admin", user: req.user });
});

// Only Doctor
router.get("/doctor-dashboard", auth, authorize("doctor"), (req, res) => {
  res.send({ message: "Welcome Doctor", user: req.user });
});

// Only Receptionist
router.get("/reception-dashboard", auth, authorize("receptionist"), (req, res) => {
  res.send({ message: "Welcome Receptionist", user: req.user });
});

// Only Patient
router.get("/patient-dashboard", auth, authorize("patient"), (req, res) => {
  res.send({ message: "Welcome Patient", user: req.user });
});

// Multiple Roles Example: Doctor + Receptionist
router.get("/appointments", auth, authorize("doctor", "receptionist"), (req, res) => {
  res.send({ message: "Appointments page", user: req.user });
});

module.exports = router;
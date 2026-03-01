const express = require("express");
const router = express.Router();
const auth = require("../middlewere/authMiddleware");
const authorize = require("../middlewere/roleMiddleware");
const { getPatients, getPatient, addPatient, updatePatient } = require("../controllers/patientController");

// Only receptionist (or admin) can access
router.get("/", auth, authorize("receptionist", "admin"), getPatients);
router.get("/:id", auth, authorize("receptionist", "admin"), getPatient);
router.post("/", auth, authorize("receptionist", "admin"), addPatient);
router.put("/:id", auth, authorize("receptionist", "admin"), updatePatient);

module.exports = router;
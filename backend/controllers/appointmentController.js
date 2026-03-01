const Appointment = require("../models/appointment");

// GET all appointments
const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patientId", "name age gender contact")
      .populate("doctorId", "name email");
    res.status(200).json(appointments);
  } catch (err) {
    res.status(500).json({ message: "Failed to get appointments", err: err.message });
  }
};

// CREATE appointment
const addAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, date, status } = req.body;
    const appointment = await Appointment.create({
      patientId,
      doctorId,
      date,
      status,
      createdBy: req.user._id
    });
    res.status(201).json({ message: "Appointment created", appointment });
  } catch (err) {
    res.status(500).json({ message: "Failed to create appointment", err: err.message });
  }
};

// UPDATE appointment status
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    res.status(200).json({ message: "Appointment updated", appointment });
  } catch (err) {
    res.status(500).json({ message: "Failed to update appointment", err: err.message });
  }
};

module.exports = { getAppointments, addAppointment, updateAppointment };
const Patient = require("../models/patient");

// GET all patients
const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.status(200).json(patients);
  } catch (err) {
    res.status(500).json({ message: "Failed to get patients", err: err.message });
  }
};

// GET single patient
const getPatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.status(200).json(patient);
  } catch (err) {
    res.status(500).json({ message: "Failed to get patient", err: err.message });
  }
};

// CREATE new patient
const addPatient = async (req, res) => {
  try {
    const { name, age, gender, contact } = req.body;
    const patient = await Patient.create({
      name,
      age,
      gender,
      contact,
      createdBy: req.user._id
    });
    res.status(201).json({ message: "Patient added", patient });
  } catch (err) {
    res.status(500).json({ message: "Failed to add patient", err: err.message });
  }
};

// UPDATE patient
const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.status(200).json({ message: "Patient updated", patient });
  } catch (err) {
    res.status(500).json({ message: "Failed to update patient", err: err.message });
  }
};

module.exports = { getPatients, getPatient, addPatient, updatePatient };
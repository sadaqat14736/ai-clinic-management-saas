// src/pages/patient/Dashboard.jsx
import React from "react";
import Navbar from "../../components/layout/Navbar";

const PatientDashboard = () => {
  return (
    <div>
      <Navbar />
      <h1>Patient Dashboard</h1>
      <p>Welcome, patient! View your profile, appointments, prescriptions, AI explanations.</p>
    </div>
  );
};

export default PatientDashboard;
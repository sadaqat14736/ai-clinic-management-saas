// src/pages/doctor/Dashboard.jsx
import React from "react";
import Navbar from "../../components/layout/Navbar";

const DoctorDashboard = () => {
  return (
    <div>
      <Navbar />
      <h1>Doctor Dashboard</h1>
      <p>Welcome, doctor! View appointments, patient history, add prescriptions, use AI tools.</p>
    </div>
  );
};

export default DoctorDashboard;
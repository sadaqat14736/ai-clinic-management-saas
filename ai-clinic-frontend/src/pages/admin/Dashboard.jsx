// src/pages/admin/Dashboard.jsx
import React from "react";
import Navbar from "../../components/layout/Navbar";

const AdminDashboard = () => {
  return (
    <div>
      <Navbar />
      <h1>Admin Dashboard</h1>
      <p>Welcome, admin! Manage doctors, receptionists, patients, and view analytics here.</p>
    </div>
  );
};

export default AdminDashboard;
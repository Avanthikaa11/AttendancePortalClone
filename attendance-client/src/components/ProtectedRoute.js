// src/components/ProtectedRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

// usage: <ProtectedRoute role="employee"><YourComponent/></ProtectedRoute>
export default function ProtectedRoute({ children, role }) {
  const token = role === "admin" ? localStorage.getItem("adminToken") : localStorage.getItem("employeeToken");
  if (!token) {
    // redirect to appropriate login
    return <Navigate to={ role === "admin" ? "/admin/login" : "/employee/login" } replace />;
  }
  return children;
}

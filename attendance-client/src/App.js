import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Landing from './pages/Landing';
import AdminRegister from './pages/AdminRegister';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import EmployeeDashboard from './pages/EmployeeDashboard';
import EmployeeLogin from './pages/EmployeeLogin';
import EmployeeForgot from './pages/EmployeeForgot';
import EmployeeReset from './pages/EmployeeReset';
import SelfieAttendance from './pages/SelfieAttendance';


import './pages/Landing.css';

// Simple ProtectedRoute component inline (you can move it to src/components/ProtectedRoute.jsx)
function ProtectedRoute({ children, role }) {
  // role === 'admin' or 'employee' or undefined (any logged-in)
  if (role === 'admin') {
    const token = localStorage.getItem('adminToken');
    if (!token) return <Route index element={null} />; // fallback (won't be used); we redirect below
    return children;
  } else if (role === 'employee') {
    const token = localStorage.getItem('employeeToken');
    if (!token) return <Route index element={null} />; // fallback
    return children;
  }
  return children;
}

export default function App(){
  return (
    // BrowserRouter here ensures Routes work. If you already wrap <App/> in index.js with BrowserRouter,
    // you can remove BrowserRouter here and export only <Routes> content.
  
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* Admin flows */}
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        {/* Protected admin dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            localStorage.getItem('adminToken') ? <AdminDashboard /> : <AdminLogin />
          }
        />

        {/* Employee flows */}
        <Route path="/employee/login" element={<EmployeeLogin />} />
        <Route path="/employee/forgot" element={<EmployeeForgot />} />
        <Route path="/employee/reset" element={<EmployeeReset />} />

        {/* EMPLOYEE DASHBOARD (protected) */}
        <Route
          path="/employee/dashboard"
          element={
            localStorage.getItem('employeeToken') ? <EmployeeDashboard/> : <EmployeeLogin />
          }
        />
        import SelfieAttendance from './pages/SelfieAttendance';


<Route path="/employee/selfie" element={
  <ProtectedRoute role="employee">
    <SelfieAttendance />
  </ProtectedRoute>
} />

        {/* fallback route (optional) */}
        <Route path="*" element={<Landing />} />
      </Routes>
    
  );
}

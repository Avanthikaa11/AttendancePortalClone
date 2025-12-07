// src/pages/EmployeeLogin.jsx
import React, { useState } from "react";
import api from "../api";
import "./EmployeeLogin.css";

export default function EmployeeLogin() {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const login = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await api.post("/employee/login", { employeeId, password });
      // backend must return token and employee
      const token = res.data.token;
      const employee = res.data.employee;
      if (!token || !employee) {
        setMsg("Login response invalid — check backend.");
        return;
      }
      localStorage.setItem("employeeToken", token);
      localStorage.setItem("employee", JSON.stringify(employee));
      // go to dashboard
      window.location.href = "/employee/dashboard";
    } catch (err) {
      setMsg(err.response?.data?.message || "Invalid credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Employee Login</h2>
        <p className="login-subtitle">Enter your credentials</p>

        <form onSubmit={login}>
          <label>Employee ID</label>
          <input value={employeeId} onChange={e=>setEmployeeId(e.target.value)} required />

          <label>Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" required />

          <button className="login-btn" type="submit">Login</button>
        </form>

        {msg && <p style={{color:'red', marginTop:10}}>{msg}</p>}
        <a href="/forgot" className="forgot-link">Forgot password?</a>
      </div>
    </div>
  );
}

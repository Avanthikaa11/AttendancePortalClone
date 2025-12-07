import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";          // axios instance: baseURL -> http://localhost:5000/api
import "./AdminLogin.css";

export default function AdminLogin(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [loading,setLoading] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/admin/login", { email, password });
      const token = res.data.token;
      if (!token) {
        setError(res.data.message || "Login failed");
        setLoading(false);
        return;
      }

      // Save token and optional admin info
      localStorage.setItem("adminToken", token);
      localStorage.setItem("adminEmail", email);

      // Navigate to admin dashboard
      nav("/admin/dashboard");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Server error - check backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-header">
          <img src={`${process.env.PUBLIC_URL}/assets/logo.jpg`} className="admin-logo" alt="logo" />
          <h2 className="admin-title">Welcome Back</h2>
          <p className="admin-sub">Sign in with your face or credentials</p>
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-left">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e=>setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e=>setPassword(e.target.value)}
              required
            />

            {error && <div style={{color:'#c42323', marginTop:8}}>{error}</div>}

            <div className="admin-actions" style={{marginTop:12}}>
              <button className="admin-btn" type="submit" disabled={loading}>
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </div>

            <div className="admin-footer">
              Don't have an account? <a href="/admin/register">Register</a>
            </div>
          </div>

          <div className="admin-form-right">
            {/* optional right column (empty) */}
          </div>
        </form>
      </div>
    </div>
  );
}

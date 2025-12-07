// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';


export default function Navbar(){
  return (
    <header className="lp-nav">
      <div className="lp-container nav-inner">
        <div className="brand">
          <img src={`${process.env.PUBLIC_URL}/assets/logo.jpg`} alt="logo" className="logo" />
          <span className="brand-text">Smart Attendance System</span>
        </div>
        <nav className="links">
          <Link to="/">Home</Link>
          <Link to="/employee/login">Employee Login</Link>
          <Link to="/admin/login">Admin</Link>
          <Link to="/about">About</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/contact" className="btn ghost">Contact Us</Link>
        </nav>
      </div>
    </header>
  );
}

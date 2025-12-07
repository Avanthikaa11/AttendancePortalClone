// src/pages/Admin.jsx
import React from 'react';
import Navbar from '../components/Navbar';
export default function Admin(){
  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>Admin Dashboard (placeholder)</h2>
        <p>Implement admin UI here: users, attendance, settings.</p>
      </div>
    </div>
  );
}

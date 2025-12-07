// src/pages/NotFound.jsx
import React from 'react';
import Navbar from '../components/Navbar';
export default function NotFound(){
  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>404 — Page not found</h2>
      </div>
    </div>
  );
}

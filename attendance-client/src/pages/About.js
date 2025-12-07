// src/pages/About.jsx
import React from 'react';
import Navbar from '../components/Navbar';
export default function About(){
  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>About</h2>
        <p>About your product / company — replace this content as needed.</p>
      </div>
    </div>
  );
}

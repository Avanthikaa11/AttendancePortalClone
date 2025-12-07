// src/pages/Pricing.jsx
import React from 'react';
import Navbar from '../components/Navbar';
export default function Pricing(){
  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>Pricing</h2>
        <div className="pricing-cards" style={{marginTop:18}}>
          <div className="price-card"><h3>Starter</h3><p>$0.99 / month</p></div>
          <div className="price-card popular"><h3>Professional</h3><p>$4.99 / month</p></div>
          <div className="price-card"><h3>Enterprise</h3><p>$7.99 / month</p></div>
        </div>
      </div>
    </div>
  );
}

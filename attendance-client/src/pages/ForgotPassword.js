// src/pages/ForgotPassword.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const nav = useNavigate();

  const send = async () => {
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/auth/forgot`, { email });
      alert('Reset token created. Token: ' + res.data.token);
      nav(`/reset?token=${res.data.token}`);
    } catch (err) {
      alert(err?.response?.data?.message || 'Error');
    }
  };

  return (
    <div className="card">
      <h3>Forgot password</h3>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <button onClick={send}>Send reset</button>
    </div>
  );
}

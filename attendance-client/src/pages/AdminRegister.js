// src/pages/AdminRegister.jsx
import React, { useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';

export default function AdminRegister(){
  const [email,setEmail] = useState('');
  const [password,setPassword]=useState('');
  const [confirm,setConfirm]=useState('');
  const [msg,setMsg]=useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/register', { email, password, confirmPassword: confirm });
      // Redirect to admin login instead of auto-login
      nav('/admin/login');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>Admin Register</h2>
        <form onSubmit={submit} style={{maxWidth:420}}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,marginBottom:8}} />
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:10,marginBottom:8}} />
          <input placeholder="Confirm password" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} style={{width:'100%',padding:10,marginBottom:8}} />
          <button className="btn primary" type="submit">Register</button>
        </form>
        <div style={{color:'tomato', marginTop:8}}>{msg}</div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';
import { useLocation } from 'react-router-dom';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function EmployeeReset(){
  const [password,setPassword] = useState('');
  const [confirm,setConfirm] = useState('');
  const [msg,setMsg] = useState('');
  const query = useQuery();
  const tokenFromQuery = query.get('token') || '';

  const submit = async (e) => {
    e.preventDefault();
    if (password !== confirm) return setMsg('Passwords must match');
    try {
      await api.post('/employee/reset', { token: tokenFromQuery, password });
      setMsg('Password updated. Please login with new password.');
    } catch (err) {
      setMsg(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>Reset Password</h2>
        <form onSubmit={submit} style={{maxWidth:420}}>
          {!tokenFromQuery && <input placeholder="Reset token" value={tokenFromQuery} disabled style={{width:'100%',padding:10,marginBottom:8}} />}
          <input placeholder="New password" type="password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',padding:10,marginBottom:8}} />
          <input placeholder="Confirm password" type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} style={{width:'100%',padding:10,marginBottom:8}} />
          <button className="btn primary" type="submit">Reset password</button>
        </form>
        <div style={{color:'tomato', marginTop:8}}>{msg}</div>
      </div>
    </div>
  );
}

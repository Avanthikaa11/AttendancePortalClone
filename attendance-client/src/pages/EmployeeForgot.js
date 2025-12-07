import React, { useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

export default function EmployeeForgot(){
  const [email,setEmail] = useState('');
  const [info,setInfo] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/employee/forgot', { email });
      // server returns token for demo - in prod you'd email it
      setInfo(`If account exists, token: ${res.data.token || 'sent'}`);
    } catch (err) {
      setInfo(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <Navbar />
      <div className="lp-container" style={{padding:40}}>
        <h2>Forgot Password</h2>
        <form onSubmit={submit} style={{maxWidth:420}}>
          <input placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,marginBottom:8}} />
          <button className="btn primary" type="submit">Create reset token</button>
        </form>
        <div style={{marginTop:12,color:'green'}}>{info}</div>
      </div>
    </div>
  );
}

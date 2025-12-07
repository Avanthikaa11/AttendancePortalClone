// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid
} from 'recharts';
import "./AdminDashboard.css";
import EmployeesList from './EmployeesList';

export default function AdminDashboard(){
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [phone,setPhone] = useState('');
  const [batchCode,setBatchCode] = useState('');
  const [msg,setMsg] = useState('');
  const [error,setError] = useState('');
  const [employees,setEmployees] = useState([]);
  const [attendanceData,setAttendanceData] = useState([]); // for charts
  const [filterEmp,setFilterEmp] = useState('');
  const [filterMonth,setFilterMonth] = useState('');

  const token = localStorage.getItem('adminToken');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      // if admin token missing redirect to admin login
      navigate('/admin/login');
      return;
    }
    fetchEmployees();
    fetchAttendanceStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await api.get('/admin/employees', { headers: { Authorization: `Bearer ${token}` }});
      setEmployees(res.data.employees || []);
    } catch (err) {
      console.error('fetchEmployees error', err);
      setError(err.response?.data?.message || 'Unable to load employees');
    }
  };

  const fetchAttendanceStats = async () => {
    try {
      const res = await api.get('/admin/attendance/stats', { headers: { Authorization: `Bearer ${token}` }});
      setAttendanceData(res.data.data || []);
    } catch (err) {
      console.warn('no stats yet', err);
      setAttendanceData([]);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');
    if (!name.trim() || !batchCode.trim()) {
      setError('Name and batch code required.');
      return;
    }
    try {
      const res = await api.post('/admin/add-employee',
        { name, email, phone, batchCode },
        { headers: { Authorization: `Bearer ${token}` }}
      );
      setMsg(`Employee added: ${res.data.employeeId}`);
      setName(''); setEmail(''); setPhone(''); setBatchCode('');
      fetchEmployees();
    } catch (err) {
      console.error('add employee error', err);
      setError(err.response?.data?.message || 'Error adding employee');
    }
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    // redirect to landing page
    navigate('/');
  };

  return (
    <div className="admin-dashboard">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>Dashboard</h2>

        <div className="admin-menu">
          <div className="admin-menu-item active">📊 Dashboard</div>
          <div className="admin-menu-item">📸 Face Update</div>
          <div className="admin-menu-item">📈 Smarter Attendance</div>
          <div className="admin-menu-item">👥 Employees</div>
        </div>

        <button className="admin-logout-btn" onClick={logout}>Logout</button>
      </aside>

      {/* MAIN AREA */}
      <div className="admin-main">
        <h1>Welcome to Codevocado Attendance System</h1>
        <p className="admin-subtitle">Dashboard Overview</p>

        <div style={{display:'flex',gap:20,alignItems:'center',marginBottom:18, flexWrap: 'wrap'}}>
          <div className="admin-stats-card">
            <h3>Total Presents</h3>
            <div className="admin-stats-value">4</div>
          </div>

          <div style={{flex:1, display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
            <input className="admin-filter-input" placeholder="Employee ID" value={filterEmp} onChange={e=>setFilterEmp(e.target.value)} style={{flex:'1 1 250px'}}/>
            <input className="admin-filter-input" placeholder="Select Month" value={filterMonth} onChange={e=>setFilterMonth(e.target.value)} style={{width:200}}/>
            <button className="admin-filter-btn" onClick={()=>fetchAttendanceStats()}>Apply Filters</button>
            <button className="admin-export-btn" onClick={() => alert('Export not implemented')}>Export to CSV</button>
          </div>
        </div>

        <div className="admin-charts">
          <div className="admin-chart-box">
            <h3>Attendance Bar Chart</h3>
            <div style={{height:320}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={attendanceData.length ? attendanceData : [
                  { date: '05/12/2025', present: 1 },
                  { date: '04/12/2025', present: 1 },
                  { date: '03/12/2025', present: 1 },
                  { date: '02/12/2025', present: 1 },
                ]}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="present" fill="#0d6fff" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="admin-chart-box">
            <h3>Attendance Line Chart</h3>
            <div style={{height:320}}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData.length ? attendanceData : [
                  { date: '05/12/2025', present: 1 },
                  { date: '04/12/2025', present: 1 },
                  { date: '03/12/2025', present: 1 },
                  { date: '02/12/2025', present: 1 },
                ]}>
                  <XAxis dataKey="date"/>
                  <YAxis/>
                  <CartesianGrid strokeDasharray="3 3"/>
                  <Tooltip/>
                  <Line type="monotone" dataKey="present" stroke="#2f9c6a" dot />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="admin-table-box" style={{marginTop:20}}>
          <h3>Attendance Table</h3>
          <table className="admin-table">
            <thead>
              <tr><th>ID</th><th>Candidate ID</th><th>Date</th><th>In Time</th><th>Out Time</th><th>Status</th><th>Location</th></tr>
            </thead>
            <tbody>
              <tr><td>4044</td><td>176</td><td>05/12/2025</td><td>18:42:57</td><td>N/A</td><td>Present</td><td><a href="#">View</a></td></tr>
              <tr><td>3972</td><td>176</td><td>04/12/2025</td><td>07:06:04</td><td>21:33:21</td><td>Present</td><td><a href="#">View</a></td></tr>
              <tr><td>3933</td><td>176</td><td>03/12/2025</td><td>07:19:13</td><td>19:45:59</td><td>Present</td><td><a href="#">View</a></td></tr>
            </tbody>
          </table>
        </div>

        <hr style={{margin:'30px 0'}}/>

        <div style={{display:'flex',gap:24,alignItems:'flex-start', flexWrap: 'wrap'}}>
          <div style={{flex:'1 1 520px'}}>
            <h3>Add Employee</h3>
            {error && <div style={{color:'tomato', marginBottom:8}}>{error}</div>}
            <form onSubmit={submit} style={{maxWidth:520}}>
              <div style={{marginBottom:8}}>
                <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid #e6edf6'}}/>
              </div>
              <div style={{marginBottom:8}}>
                <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid #e6edf6'}}/>
              </div>
              <div style={{marginBottom:8}}>
                <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid #e6edf6'}}/>
              </div>
              <div style={{marginBottom:8}}>
                <input placeholder="Batch code (e.g. 0225)" value={batchCode} onChange={e=>setBatchCode(e.target.value)} style={{width:'100%',padding:10,borderRadius:8,border:'1px solid #e6edf6'}}/>
              </div>
              <button className="btn primary" type="submit">Add Employee</button>
              <div style={{marginTop:12,color: 'green'}}>{msg}</div>
            </form>
          </div>

          <div style={{width:350}}>
            <h3>Employees</h3>
            <EmployeesList employees={employees}/>
          </div>
        </div>

      </div>
    </div>
  );
}

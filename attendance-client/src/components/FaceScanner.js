// src/pages/AttendancePage.js
import React from 'react';
import FaceScanner from '../components/FaceScanner';
import axios from 'axios';

export default function AttendancePage(){
  const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  const handleCapture = async ({ image, descriptor }) => {
    try {
      // search for match
      const search = await axios.post(`${API}/api/attendance/search`, { descriptor });
      if (search.data.matched) {
        // mark attendance
        await axios.post(`${API}/api/attendance/mark`, { userId: search.data.userId, image });
        alert('Attendance marked for ' + search.data.userName);
      } else {
        alert('No match found');
      }
    } catch (err) {
      console.error(err);
      alert('Error during attendance');
    }
  };

  return (
    <div>
      <h2>Mark Attendance</h2>
      <FaceScanner onCapture={handleCapture} />
    </div>
  );
}

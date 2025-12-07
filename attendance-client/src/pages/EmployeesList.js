// src/pages/EmployeesList.jsx
import React from 'react';

export default function EmployeesList({ employees = [] }){
  return (
    <div>
      {employees.length === 0 ? <div>No employees yet</div> :
        <ul style={{listStyle:'none',padding:0,margin:0}}>
          {employees.map(emp => (
            <li key={emp._id} style={{padding:'8px 6px',borderBottom:'1px solid #f0f0f0'}}>
              <div style={{fontWeight:700}}>{emp.name}</div>
              <div style={{fontSize:13,color:'#666'}}>{emp.employeeId} — {emp.email}</div>
            </li>
          ))}
        </ul>
      }
    </div>
  );
}

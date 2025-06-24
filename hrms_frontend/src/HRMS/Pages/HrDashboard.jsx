import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './HrDashboard.css';
import '../../App.css';
import EmployeeManagement from './EmployeeManagement';

const HrDashboard = () => {
  const [activeTab, setActiveTab] = useState('employee');
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [salaryData, setSalaryData] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState({});

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedInUser')) || {
      name: 'HR Admin',
      email: 'hr@example.com'
    };
    setLoggedInUser(user);

    const savedLeaves = JSON.parse(localStorage.getItem('leaveRequests')) || [];
    setLeaveRequests(savedLeaves);

    const savedAttendance = JSON.parse(localStorage.getItem('attendanceRecords')) || {};
    setAttendanceData(savedAttendance);

    const token = localStorage.getItem("token");

    axios.get("http://localhost:8080/api/auth/employees", {
      headers: { Authorization: 'Bearer ${token}' }
    }).then(empRes => {
      axios.get("http://localhost:8080/api/salaries")
        .then(salRes => {
          const salaryMap = new Map();
          salRes.data.forEach(s => salaryMap.set(s.email, s));

          const merged = empRes.data.map(emp => {
            const salaryInfo = salaryMap.get(emp.email) || { salary: '', message: '' };
            return {
              name: emp.fullName,
              email: emp.email,
              ...salaryInfo
            };
          });

          setSalaryData(merged);
        });
    }).catch(err => console.error("Error fetching employee/salary data", err));
  }, []);

  const updateSalary = (index, field, value) => {
    const updated = [...salaryData];
    updated[index][field] = value;
    setSalaryData(updated);
  };

  const saveSalary = () => {
    axios.post("http://localhost:8080/api/salaries/update", salaryData)
      .then(() => alert('✅ Salary records updated!'))
      .catch(() => alert('❌ Failed to update salary records'));
  };

  const handleDecision = (index, status) => {
    const updated = [...leaveRequests];
    updated[index].status = status;
    localStorage.setItem('leaveRequests', JSON.stringify(updated));
    setLeaveRequests(updated);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'employee':
        return <EmployeeManagement />;
      case 'leave':
        return (
          <div className="card">
            <h2>Leave Requests</h2>
            <ul>
              {leaveRequests.map((req, index) => (
                <li key={index}>
                  <strong>{req.name} ({req.email})</strong><br />
                  {req.date} - {req.reason} - <em>{req.status}</em>
                  {req.status === 'Pending' && (
                    <>
                      <button onClick={() => handleDecision(index, 'Approved')}>Approve</button>
                      <button onClick={() => handleDecision(index, 'Rejected')}>Reject</button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      case 'attendance':
        return (
          <div className="card">
            <h2>Attendance Records</h2>
            {Object.entries(attendanceData).map(([email, days]) => (
              <div key={email}>
                <strong>{email}</strong>
                <ul>
                  {Object.entries(days).map(([date, time]) => (
                    <li key={date}>{date} - {time}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );
      case 'salary':
        return (
          <div className="card">
            <h2>Salary Management</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Salary</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {salaryData.map((emp, index) => (
                  <tr key={index}>
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>
                      <input
                        type="text"
                        value={emp.salary}
                        onChange={(e) => updateSalary(index, 'salary', e.target.value)}
                      />
                    </td>
                    <td>
                      <textarea
                        rows="2"
                        value={emp.message || ''}
                        onChange={(e) => updateSalary(index, 'message', e.target.value)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button className="save-salary-btn" onClick={saveSalary}>Save Salary Records</button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="hr-dashboard">
      <div className="sidebar">
        <div className="user-info">
          <strong>{loggedInUser.name}</strong><br />
          <small>{loggedInUser.email}</small>
        </div>
        <ul>
          <li onClick={() => setActiveTab('employee')}>Employee Management</li>
          <li onClick={() => setActiveTab('leave')}>Leave Requests</li>
          <li onClick={() => setActiveTab('attendance')}>Attendance</li>
          <li onClick={() => setActiveTab('salary')}>Salary</li>
        </ul>
      </div>
      <div className="hr-content">
        <h1>HR Dashboard</h1>
        {renderContent()}
      </div>
    </div>
  );
};

export default HrDashboard;
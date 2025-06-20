import React, { useEffect, useState } from 'react';
import '../../App.css'; // Global styles
import './HrDashboard.css'; // Local dashboard-specific styles
import EmployeeManagement from './EmployeeManagement';

const HrDashboard = () => {
  const [activeTab, setActiveTab] = useState('employee');
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [salaryData, setSalaryData] = useState([
    { name: 'John Doe', email: 'john@example.com', salary: '₹60,000' }
  ]);

  useEffect(() => {
    const requests = JSON.parse(localStorage.getItem('leaveRequests')) || [];
    setLeaveRequests(requests);
    const attendance = JSON.parse(localStorage.getItem('attendanceRecords')) || {};
    setAttendanceData(attendance);
  }, []);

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
                  {req.date} - {req.reason} - <strong>{req.status}</strong>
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
            <ul>
              {Object.entries(attendanceData).map(([date, time]) => (
                <li key={date}><strong>{date}</strong>: {time}</li>
              ))}
            </ul>
          </div>
        );
      case 'salary':
        return (
          <div className="card">
            <h2>Salary Info</h2>
            <table>
              <thead>
                <tr><th>Name</th><th>Email</th><th>Salary</th></tr>
              </thead>
              <tbody>
                {salaryData.map((emp, i) => (
                  <tr key={i}><td>{emp.name}</td><td>{emp.email}</td><td>{emp.salary}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="hr-dashboard">
      <aside className="sidebar">
        <ul>
          <li onClick={() => setActiveTab('employee')}>Employee Management</li>
          <li onClick={() => setActiveTab('leave')}>Leave Requests</li>
          <li onClick={() => setActiveTab('attendance')}>Attendance</li>
          <li onClick={() => setActiveTab('salary')}>Salary Check</li>
        </ul>
      </aside>
      <main className="hr-content">
        <h1>HR Dashboard</h1>
        {renderContent()}
      </main>
    </div>
  );
};

export default HrDashboard;

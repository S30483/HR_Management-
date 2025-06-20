import React, { useState, useEffect } from 'react';
import '../../App.css'; // ✅ Global app-wide styles
import './EmployeeDashboard.css'; // Local styles
const EmployeeDashboard = () => {
  const [activeTab, setActiveTab] = useState('leave');
  const [leaveDate, setLeaveDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');
  const [submittedRequests, setSubmittedRequests] = useState([]);
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [salaryInfo] = useState({ name: 'John Doe', salary: '₹60,000', status: 'Credited' });

  useEffect(() => {
    const requests = JSON.parse(localStorage.getItem('leaveRequests')) || [];
    setSubmittedRequests(requests);

    const today = new Date().toLocaleDateString();
    const attendance = JSON.parse(localStorage.getItem('attendanceRecords')) || {};
    setAttendanceMarked(!!attendance[today]);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      date: leaveDate,
      reason: leaveReason,
      submittedAt: new Date().toLocaleString(),
      status: 'Pending'
    };
    const updated = [...submittedRequests, newRequest];
    localStorage.setItem('leaveRequests', JSON.stringify(updated));
    setSubmittedRequests(updated);
    setLeaveDate('');
    setLeaveReason('');
    alert('Leave Request Sent!');
  };

  const markAttendance = () => {
    const today = new Date().toLocaleDateString();
    const attendance = JSON.parse(localStorage.getItem('attendanceRecords')) || {};
    attendance[today] = new Date().toLocaleTimeString();
    localStorage.setItem('attendanceRecords', JSON.stringify(attendance));
    setAttendanceMarked(true);
  };

  return (
    <div className="employee-dashboard">
      <h1>Employee Dashboard</h1>

      <div className="tabs">
        <button className={activeTab === 'leave' ? 'active' : ''} onClick={() => setActiveTab('leave')}>Leave Request</button>
        <button className={activeTab === 'salary' ? 'active' : ''} onClick={() => setActiveTab('salary')}>Salary Details</button>
      </div>

      {activeTab === 'leave' && (
        <>
          <form onSubmit={handleSubmit}>
            <label>Leave Date:
              <input type="date" value={leaveDate} onChange={(e) => setLeaveDate(e.target.value)} required />
            </label>
            <label>Reason:
              <textarea value={leaveReason} onChange={(e) => setLeaveReason(e.target.value)} required />
            </label>
            <button type="submit">Submit</button>
          </form>

          <div className="section">
            <h2>My Leave Requests</h2>
            {submittedRequests.length === 0 ? <p>No leave requests yet.</p> : (
              <ul>
                {submittedRequests.map((req, i) => (
                  <li key={i}><strong>{req.date}</strong> - {req.reason} - <em>{req.status}</em></li>
                ))}
              </ul>
            )}
          </div>

          <div className="section">
            <h2>Daily Attendance</h2>
            {attendanceMarked ? (
              <p className="marked">✅ Attendance already marked</p>
            ) : (
              <button onClick={markAttendance}>Mark Attendance</button>
            )}
          </div>
        </>
      )}

      {activeTab === 'salary' && (
        <div className="section">
          <h2>Salary Details</h2>
          <table>
            <thead>
              <tr><th>Name</th><th>Salary</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr><td>{salaryInfo.name}</td><td>{salaryInfo.salary}</td><td>{salaryInfo.status}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;

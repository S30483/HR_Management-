import React, { useState, useEffect } from 'react';
import './EmployeeDashboard.css';
import '../../App.css';

const EmployeeDashboard = () => {
  const [activeTab, setActiveTab] = useState('leave');
  const [leaveDate, setLeaveDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('');
  const [submittedRequests, setSubmittedRequests] = useState([]);
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [salaryInfo, setSalaryInfo] = useState({});
  const [user, setUser] = useState({});
useEffect(() => {
  const currentUser = JSON.parse(localStorage.getItem("loggedInUser")) || {};
  setUser(currentUser);

  const requests = JSON.parse(localStorage.getItem('leaveRequests')) || [];
  setSubmittedRequests(requests.filter(r => r.email === currentUser.email));

  const today = new Date().toLocaleDateString();
  const allAttendance = JSON.parse(localStorage.getItem('attendanceRecords')) || {};
  setAttendanceMarked(!!(allAttendance[currentUser.email] && allAttendance[currentUser.email][today]));

  // Wait until email is available before fetching salary
  if (currentUser.email) {
    fetch("http://localhost:8080/api/salaries")
      .then(res => res.json())
      .then(data => {
        const record = data.find(s => s.email === currentUser.email);
        if (record) {
          setSalaryInfo(record);
        } else {
          console.warn("No salary record found for", currentUser.email);
        }
      })
      .catch(err => console.error("Failed to load salary", err));
  }
}, []);


  const handleSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      email: user.email,
      name: user.name,
      date: leaveDate,
      reason: leaveReason,
      submittedAt: new Date().toLocaleString(),
      status: 'Pending'
    };
    const all = JSON.parse(localStorage.getItem('leaveRequests')) || [];
    const updated = [...all, newRequest];
    localStorage.setItem('leaveRequests', JSON.stringify(updated));
    setSubmittedRequests(updated.filter(r => r.email === user.email));
    setLeaveDate('');
    setLeaveReason('');
    alert('Leave Request Sent!');
  };

  const markAttendance = () => {
    const today = new Date().toLocaleDateString();
    const attendance = JSON.parse(localStorage.getItem('attendanceRecords')) || {};
    if (!attendance[user.email]) attendance[user.email] = {};
    attendance[user.email][today] = new Date().toLocaleTimeString();
    localStorage.setItem('attendanceRecords', JSON.stringify(attendance));
    setAttendanceMarked(true);
  };

  return (
    <div className="employee-dashboard">
<div className="user-info">
  Logged in as:<br />
  <strong>{user.name || 'No Name'}</strong><br />
  <small>{user.email || 'No Email'}</small>
</div>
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
            <ul>
              {submittedRequests.map((req, i) => (
                <li key={i}>{req.date} - {req.reason} - <em>{req.status}</em></li>
              ))}
            </ul>
          </div>

          <div className="section">
            <h2>Attendance</h2>
            {attendanceMarked ? (
              <p className="marked">✅ Marked today</p>
            ) : (
              <button onClick={markAttendance}>Mark Attendance</button>
            )}
          </div>
        </>
      )}

   {activeTab === 'salary' && (
  <div className="section">
    <h2>My Salary</h2>
    {salaryInfo ? (
      <table>
        <thead><tr><th>Salary</th><th>HR Note</th></tr></thead>
        <tbody><tr>
          <td>{salaryInfo.salary}</td>
          <td>{salaryInfo.message || '—'}</td>
        </tr></tbody>
      </table>
    ) : (
      <p>No salary record found.</p>
    )}
  </div>
)}

    </div>
  );
};

export default EmployeeDashboard;

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './FinanceDashboard.css';

const FinanceDashboard = () => {
  const [salaryData, setSalaryData] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:8080/api/auth/employees", {
      headers: { Authorization: `Bearer ${token}` }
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
    }).catch(err => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="finance-dashboard">
      <h1>Finance Dashboard</h1>
      <table className="salary-table">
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
              <td>{emp.salary}</td>
              <td>{emp.message || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FinanceDashboard;

import React from 'react';
import '../../App.css';
import EmployeeManagement from './EmployeeManagement';

const HrDashboard = () => {
  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">HR Dashboard</h1>
      <EmployeeManagement />
    </div>
  );
};

export default HrDashboard;

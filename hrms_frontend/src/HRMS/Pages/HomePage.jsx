import React from 'react'
import './HomePage.css';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          Excellia<span>HRMS</span>
        </div>

        <div className="nav-links">
          <Link to="/login">
          <button className="login-btn">Login</button>
          </Link>
          <Link to="/registration">
           <button className="regis-btn">Registration</button>
          </Link>
        </div>
      </header>

      {/* Hero section */}
      <main className="hero">
        <h1>
          Welcome to the Human Resource Management System
     {/* <span className="purple"> XYZ</span> */}
          {/* <br />
          side. */}
        </h1>
        <p>Simplifying HR tasks, improving productivity, and connecting your people.</p>
        <br />
        <p>From employee onboarding and attendance tracking to leave management and payroll processing, our system provides intuitive tools that help HR teams stay organized and efficient. </p>
      </main>
    </div>
  );
}

export default HomePage;
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log("Backend response: ",data);

      if (response.ok) {
        setMessage(`✅ Login successful! Welcome, ${data.email}`);
       
        // Store common info in local storage
        localStorage.setItem("email", data.email);
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        
        // Navigate to dashboard based on role
        if (data.role?.toLowerCase() === "admin") {
          navigate("/admin/dashboard");

        } else if (data.role?.toLowerCase() === "hr") {
           navigate("/hr/dashboard");
          
        } else if (data.role?.toLowerCase() === "employee") {
          navigate("/employee/dashboard");
        } else {
          setMessage("❌ Unknown role. Access denied.");
}
      } else {
        setMessage(`❌ ${data.message || 'Login failed'}`);
      }
    } catch (error) {
     console.error('login error:', error);
      setMessage("❌ Error logging in. Please try again.");
     
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Sign In</h2>

        <label htmlFor="email">Email ID</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="forgot-password">
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>

        <button type="submit" className="sign-in-button">
          Sign In
        </button>

        {message && <p className="login-message">{message}</p>}
      </form>
    </div>
  );
}

export default Login;

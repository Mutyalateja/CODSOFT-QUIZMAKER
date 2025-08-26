import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../utils/api";
import "./Register.css";

export default function Register() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await API.post("/auth/register", formData);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        {/* Left - Form */}
        <div className="register-left">
          <h2>Create Your Account</h2>
          <p>Join us and start your journey today!</p>
          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={handleChange}
              required
            />
            <button type="submit">Register</button>
          </form>
        </div>

        {/* Right - Image */}
        <div className="register-right">
          <img 
  src="/register-illustration.png" 
  alt="Register"

            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://via.placeholder.com/400x300?text=Welcome+to+Exam+Portal';
            }}
          />
        </div>
      </div>
    </div>
  );
}

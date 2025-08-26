import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Logo Section */}
      <div className="navbar-logo">
        <span className="logo-icon">🎓</span>
        <h2 className="logo-text">Exam Portal</h2>
      </div>

      {/* Hamburger for Mobile */}
      <div
        className={`hamburger ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menu Items */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        {!token ? (
          <>
            <li>
              <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
            </li>
            <li>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link to="/exam" onClick={() => setMenuOpen(false)}>Start Exam</Link>
            </li>
            <li>
              <Link to="/result" onClick={() => setMenuOpen(false)}>Result</Link>
            </li>
            {/* ✅ New Create Quiz Link */}
            <li>
              <Link to="/create-quiz" onClick={() => setMenuOpen(false)}>Create Quiz</Link>
            </li>
            <li>
              <button onClick={handleLogout} className="nav-btn">Logout</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}


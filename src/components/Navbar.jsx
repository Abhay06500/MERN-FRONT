import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear saved auth/session data
    localStorage.removeItem("user");

    // Redirect to login page
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h1 className="logo">🛍️ Shop Manager</h1>
      <div className="links">
        <a href="/shops">Shops</a>
        <a href="/products">Add Product</a>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}


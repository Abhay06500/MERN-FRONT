import { BrowserRouter, Routes, Route, Link, Navigate, useLocation, } from "react-router-dom";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Shops from "./Pages/Shops";
import Products from "./Pages/Products";
import Navbar from "./components/Navbar";
import "./App.css";
import { useEffect, useState } from "react";

export default function App() {
  const [user, setUser] = useState(() => {
    // Always get the latest user from localStorage
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // Listen for changes in localStorage (for multi-tab support)
  useEffect(() => {
    const syncUser = () => {
      const storedUser = localStorage.getItem("user");
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  // Also update user state on every navigation
  const location = useLocation();
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser ? JSON.parse(storedUser) : null);
  }, [location]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <>
      {user && <Navbar onLogout={handleLogout} />}
      <Routes>
        {!user && (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
        {user && (
          <>
            <Route path="/shops" element={<Shops />} />
            <Route path="/products" element={<Products />} />
            <Route path="*" element={<Navigate to="/shops" replace />} />
          </>
        )}
      </Routes>
    </>
  );
}
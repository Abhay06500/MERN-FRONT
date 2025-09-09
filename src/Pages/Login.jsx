import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");      // success message
  const [error, setError] = useState("");  // error message

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); // important: prevents default form submission
    setMsg("");
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      setMsg(res.data.msg); // "Login successful"
      setError("");

      // Save user info to localStorage or context if needed
      localStorage.setItem("user", JSON.stringify(res.data.user));
      window.location.reload();
      // Navigate to shops page after successful login
      setTimeout(() => {
        navigate("/shops");
      }, 2000); // small delay so user can see message
    } catch (err) {
      console.log(err.response); // check error from backend
      if (err.response && err.response.data && err.response.data.msg) {
        setError(err.response.data.msg); // show "Invalid credentials" etc.
      } else {
        setError("Something went wrong. Please try again.");
      }
      setMsg("");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            className="login-input"
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="login-input"
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="signup-message">
          <span>Don't have an account?</span>
          <Link to="/register" className="signup-btn">
            Signup
          </Link>
        </div>

        {msg && <p className="login-msg success-msg">{msg}</p>}
        {error && <p className="login-msg error-msg">{error}</p>}
      </div>
    </div>
  );
}

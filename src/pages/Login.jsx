import React, { useState } from "react";
import "./Login.css"; 

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", { email, password });
    alert("Welcome back to Cafe Cloud 9 ☕✨");
  };

  return (
    <div className="login-page">
      <div className="login-card shadow-lg">
        <h2 className="text-center mb-4">☕ Cafe Cloud 9</h2>
        <h4 className="text-center mb-3">Login</h4>
        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-bold">
              Email
            </label>
            <input
              autoComplete="off"
              type="email"
              className="form-control"
              id="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-bold">
              Password
            </label>
            <input
              autoComplete="off"
              type="password"
              className="form-control"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Button */}
          <div className="d-grid">
            <button type="submit" className="btn btn-coffee">
              Login
            </button>
          </div>
        </form>

        <p className="text-center mt-3 mb-0">
          New here?{" "}
          <a href="/register" className="register-link">
            Create Account
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;

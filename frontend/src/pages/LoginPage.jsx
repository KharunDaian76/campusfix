// LoginPage.jsx
// Simple login form that talks to /api/auth/login.
// On success, it redirects to the correct dashboard based on the user's role.

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/api.js";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(email, password);

      // Save user info so other pages can read it if needed.
      // (This is a simple demo - not secure storage.)
      localStorage.setItem("campusfix_user", JSON.stringify(data.user));

      if (data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <div className="auth-card">
        <h2>Login to CampusFix</h2>
        <p className="auth-sub">
          Use one of the demo accounts shown below to try the app.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <p className="form-error">{error}</p>}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@campus.edu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="auth-demo">
          <h4>Demo accounts</h4>
          <ul>
            <li>
              <strong>Student:</strong> student@campus.edu / student123
            </li>
            <li>
              <strong>Admin:</strong> admin@campus.edu / admin123
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

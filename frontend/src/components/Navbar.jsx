// Navbar.jsx
// Top navigation bar.
//
// The brand on the left now shows a university-style logo
// next to the "CampusFix" title.
// Each navigation link uses <NavLink> so React Router can highlight
// the active page automatically.

import { NavLink } from "react-router-dom";

// Import the logo image. Vite handles the asset URL for us.
import logo from "../assets/logo.png";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* ===== Brand (logo + title) ===== */}
        <NavLink to="/" className="navbar-brand">
          <img
            src={logo}
            alt="CampusFix logo"
            className="navbar-logo-img"
          />
          <span className="navbar-logo-text">CampusFix</span>
        </NavLink>

        {/* ===== Navigation links ===== */}
        <nav className="navbar-links">
          <NavLink to="/" end className="nav-link">
            Home
          </NavLink>
          <NavLink to="/student" className="nav-link">
            Student
          </NavLink>
          <NavLink to="/admin" className="nav-link">
            Admin
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/login" className="nav-link nav-link-button">
            Login
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

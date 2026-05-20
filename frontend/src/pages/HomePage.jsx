// HomePage.jsx
// Landing page for CampusFix.
//
// The hero section uses a university photo as a full-width background.
// A dark overlay sits on top of the image so the white title and text
// remain easy to read on any image.
//
// Below the hero we show a centered "How it works" section
// with three feature cards.

import { Link } from "react-router-dom";

// Import the hero background image. Vite handles the asset URL automatically.
import universityImage from "../assets/UniversityImage.jpg";

function HomePage() {
  return (
    <div className="home-page">
      {/* ====== HERO SECTION ====== */}
      {/* The background image is set inline so the imported asset URL is used. */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${universityImage})` }}
      >
        {/* Dark overlay makes the white text readable on any photo */}
        <div className="hero-overlay" aria-hidden="true"></div>

        {/* Content sits above the overlay (see .hero-content z-index in CSS) */}
        <div className="hero-content">
          <h1 className="hero-title">Welcome to CampusFix</h1>
          <p className="hero-subtitle">
            A simple way for students to report campus problems and for admins
            to keep track of them - all in one place.
          </p>

          <div className="hero-actions">
            <Link to="/student" className="btn btn-primary btn-large">
              Report an Issue
            </Link>
            <Link to="/about" className="btn btn-light btn-large">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* ====== HOW IT WORKS SECTION ====== */}
      <section className="features container">
        <h2 className="section-title section-title-center">How it works</h2>
        <p className="section-sub section-sub-center">
          Three simple steps from spotting a problem to seeing it fixed.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-number">1</div>
            <h3>Report</h3>
            <p>
              Students fill out a short form to describe the issue, choose a
              category, and add a location.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-number">2</div>
            <h3>Track</h3>
            <p>
              Each issue gets a clear status badge so everyone can see if it is
              pending, in progress, or resolved.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-number">3</div>
            <h3>Resolve</h3>
            <p>
              Admins update the status as the problem gets fixed and remove old
              issues once they are no longer needed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

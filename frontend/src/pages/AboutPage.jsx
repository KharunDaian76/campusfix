// AboutPage.jsx
// Short description of what CampusFix is and what tech it uses.

function AboutPage() {
  return (
    <div className="container about-page">
      <h2 className="section-title">About CampusFix</h2>

      <p>
        CampusFix is a small educational project that lets students report
        problems they see on campus - like broken equipment, water leaks, or
        Wi-Fi issues - and lets admins keep track of them.
      </p>

      <h3>Tech Stack</h3>
      <ul className="about-list">
        <li>
          <strong>Frontend:</strong> React + Vite, React Router, plain CSS
        </li>
        <li>
          <strong>Backend:</strong> Node.js + Express
        </li>
        <li>
          <strong>Storage:</strong> A simple JSON file (no database)
        </li>
      </ul>

      <h3>Goal</h3>
      <p>
        This project is meant for learning. The code is kept short and clear so
        new developers can read every file and understand what it does.
      </p>
    </div>
  );
}

export default AboutPage;

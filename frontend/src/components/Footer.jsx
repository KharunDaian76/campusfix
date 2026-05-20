// Footer.jsx
// Simple footer shown on every page.

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© {year} CampusFix - University Issue Reporting System</p>
        <p className="footer-sub">Made for educational purposes.</p>
      </div>
    </footer>
  );
}

export default Footer;

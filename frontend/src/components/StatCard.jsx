// StatCard.jsx
// Small reusable card that shows one summary number on the admin dashboard.
//
// Props:
//   icon   - any JSX (we pass a small SVG)
//   number - the big number to display
//   label  - short text below the number (e.g. "Pending")
//   color  - color theme for the icon chip: "blue" | "amber" | "purple" | "green"

function StatCard({ icon, number, label, color = "blue" }) {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-icon" aria-hidden="true">
        {icon}
      </div>

      <div className="stat-body">
        <span className="stat-number">{number}</span>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  );
}

export default StatCard;

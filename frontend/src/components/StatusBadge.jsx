// StatusBadge.jsx
// Small colored label that shows the status of an issue.
// Each status uses a different CSS class for color.

function StatusBadge({ status }) {
  // Convert "In Progress" -> "in-progress" so we can use it in CSS class names.
  const cssClass = "status-badge status-" + (status || "pending")
    .toLowerCase()
    .replace(/\s+/g, "-");

  return <span className={cssClass}>{status || "Pending"}</span>;
}

export default StatusBadge;

// IssueCard.jsx
// Displays a single issue as a card.
// Admin view also shows controls to change status or delete.

import StatusBadge from "./StatusBadge.jsx";

function IssueCard({ issue, isAdmin = false, onStatusChange, onDelete }) {
  const formattedDate = new Date(issue.createdAt).toLocaleDateString();

  return (
    <article className="issue-card">
      <div className="issue-card-header">
        <h3 className="issue-card-title">{issue.title}</h3>
        <StatusBadge status={issue.status} />
      </div>

      <p className="issue-card-description">{issue.description}</p>

      <div className="issue-card-meta">
        <span>
          <strong>Category:</strong> {issue.category}
        </span>
        <span>
          <strong>Location:</strong> {issue.location}
        </span>
        <span>
          <strong>Reported by:</strong> {issue.reportedBy}
        </span>
        <span>
          <strong>Date:</strong> {formattedDate}
        </span>
      </div>

      {isAdmin && (
        <div className="issue-card-actions">
          <label htmlFor={`status-${issue.id}`}>Change status:</label>
          <select
            id={`status-${issue.id}`}
            value={issue.status}
            onChange={(e) => onStatusChange(issue.id, e.target.value)}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <button
            type="button"
            className="btn btn-danger"
            onClick={() => onDelete(issue.id)}
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default IssueCard;

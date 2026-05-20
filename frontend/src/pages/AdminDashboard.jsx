// AdminDashboard.jsx
// Admin can see all issues, filter by status, change status, or delete issues.
//
// The four summary "stat cards" at the top use a small reusable component
// called StatCard. The icons next to the numbers are simple inline SVGs
// (no icon library needed) so the project stays beginner friendly.

import { useEffect, useMemo, useState } from "react";

import IssueCard from "../components/IssueCard.jsx";
import StatCard from "../components/StatCard.jsx";

import {
  getIssues,
  updateIssue,
  deleteIssue,
} from "../services/api.js";

/* -----------------------------------------------------------
   Inline SVG icons used inside the stat cards.
   Kept as small constants so the JSX below stays clean.
   ----------------------------------------------------------- */
const iconTotal = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="4" y="4" width="16" height="16" rx="3" />
    <path d="M8 9h8M8 13h8M8 17h5" />
  </svg>
);

const iconPending = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const iconInProgress = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12a9 9 0 1 1-3-6.7" />
    <path d="M21 4v5h-5" />
  </svg>
);

const iconResolved = (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12l3 3 5-6" />
  </svg>
);

function AdminDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  async function loadIssues() {
    try {
      setLoading(true);
      const data = await getIssues();
      setIssues(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIssues();
  }, []);

  async function handleStatusChange(id, newStatus) {
    try {
      const updated = await updateIssue(id, { status: newStatus });
      setIssues((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this issue?"
    );
    if (!confirmed) return;

    try {
      await deleteIssue(id);
      setIssues((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  // List shown after applying the current filter (All / Pending / ...)
  const filteredIssues = useMemo(() => {
    if (filter === "All") return issues;
    return issues.filter((item) => item.status === filter);
  }, [issues, filter]);

  // Numbers used in the four stat cards at the top
  const counts = useMemo(() => {
    return {
      total: issues.length,
      pending: issues.filter((i) => i.status === "Pending").length,
      inProgress: issues.filter((i) => i.status === "In Progress").length,
      resolved: issues.filter((i) => i.status === "Resolved").length,
    };
  }, [issues]);

  return (
    // dashboard-page provides the soft gradient background
    <div className="dashboard-page">
      <div className="container dashboard">
        <h2 className="section-title">Admin Dashboard</h2>
        <p className="section-sub">
          Manage all reported issues. Update their status or remove old ones.
        </p>

        {/* ====== Summary stat cards ====== */}
        <div className="stats-grid">
          <StatCard
            icon={iconTotal}
            number={counts.total}
            label="Total Issues"
            color="blue"
          />
          <StatCard
            icon={iconPending}
            number={counts.pending}
            label="Pending"
            color="amber"
          />
          <StatCard
            icon={iconInProgress}
            number={counts.inProgress}
            label="In Progress"
            color="purple"
          />
          <StatCard
            icon={iconResolved}
            number={counts.resolved}
            label="Resolved"
            color="green"
          />
        </div>

        {/* ====== Filter bar ====== */}
        <div className="filter-bar">
          <label htmlFor="filter">Filter by status:</label>
          <select
            id="filter"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <span className="filter-count">
            Showing {filteredIssues.length} of {issues.length}
          </span>
        </div>

        {/* ====== Issue list ====== */}
        {loading && <p>Loading issues...</p>}
        {error && <p className="form-error">{error}</p>}
        {!loading && filteredIssues.length === 0 && (
          <p className="empty-state">No issues match this filter.</p>
        )}

        <div className="issue-list">
          {filteredIssues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              isAdmin={true}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

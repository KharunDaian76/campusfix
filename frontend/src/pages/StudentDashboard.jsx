// StudentDashboard.jsx
// Students see a form to report a new issue and a list of all reported issues.
//
// The whole page is wrapped in `.dashboard-page` so it gets a soft
// gradient background, the same as the Admin Dashboard.

import { useEffect, useState } from "react";

import IssueForm from "../components/IssueForm.jsx";
import IssueCard from "../components/IssueCard.jsx";

import { getIssues, createIssue } from "../services/api.js";

function StudentDashboard() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  async function handleCreate(formData) {
    const newIssue = await createIssue(formData);
    setIssues((prev) => [newIssue, ...prev]);
  }

  return (
    // dashboard-page gives this page the same soft gradient background
    <div className="dashboard-page">
      <div className="container dashboard">
        <h2 className="section-title">Student Dashboard</h2>
        <p className="section-sub">
          Report a new issue and see the list of all issues reported on campus.
        </p>

        <div className="dashboard-grid">
          {/* Left panel: report a new issue */}
          <div className="dashboard-left">
            <IssueForm onSubmit={handleCreate} />
          </div>

          {/* Right panel: list of all issues */}
          <div className="dashboard-right">
            <h3 className="panel-title">All Reported Issues</h3>

            {loading && <p>Loading issues...</p>}
            {error && <p className="form-error">{error}</p>}
            {!loading && issues.length === 0 && (
              <p className="empty-state">No issues yet.</p>
            )}

            <div className="issue-list">
              {issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;

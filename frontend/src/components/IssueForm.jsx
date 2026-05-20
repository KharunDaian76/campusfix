// IssueForm.jsx
// Form used by students to report a new campus issue.
// All state is managed locally with useState.

import { useState } from "react";

const initialState = {
  title: "",
  description: "",
  category: "Classroom",
  location: "",
  reportedBy: "",
};

function IssueForm({ onSubmit }) {
  const [formData, setFormData] = useState(initialState);
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.title.trim() || !formData.description.trim()) {
      setError("Please provide a title and description.");
      return;
    }

    try {
      await onSubmit(formData);
      setFormData(initialState);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="issue-form" onSubmit={handleSubmit}>
      <h3>Report a new issue</h3>

      {error && <p className="form-error">{error}</p>}

      <label htmlFor="title">Title</label>
      <input
        id="title"
        name="title"
        type="text"
        placeholder="e.g. Broken projector in Lecture Hall 2"
        value={formData.title}
        onChange={handleChange}
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        rows="4"
        placeholder="Describe the problem in a few sentences..."
        value={formData.description}
        onChange={handleChange}
      />

      <label htmlFor="category">Category</label>
      <select
        id="category"
        name="category"
        value={formData.category}
        onChange={handleChange}
      >
        <option value="Classroom">Classroom</option>
        <option value="Hostel">Hostel</option>
        <option value="Lab">Lab</option>
        <option value="Network">Network</option>
        <option value="Library">Library</option>
        <option value="Other">Other</option>
      </select>

      <label htmlFor="location">Location</label>
      <input
        id="location"
        name="location"
        type="text"
        placeholder="e.g. Block A - Room 201"
        value={formData.location}
        onChange={handleChange}
      />

      <label htmlFor="reportedBy">Your email</label>
      <input
        id="reportedBy"
        name="reportedBy"
        type="email"
        placeholder="you@campus.edu"
        value={formData.reportedBy}
        onChange={handleChange}
      />

      <button type="submit" className="btn btn-primary">
        Submit Issue
      </button>
    </form>
  );
}

export default IssueForm;

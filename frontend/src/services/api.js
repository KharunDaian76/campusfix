// api.js
// Small helper functions for talking to the backend.
// Keeping all fetch calls in one file makes pages easier to read.
//
// NOTE: The frontend now talks to the DEPLOYED backend on Render
// instead of the local Express server (http://localhost:5000).
// To run against a local backend during development, just change
// BASE_URL below back to "http://localhost:5000/api".

const BASE_URL = "https://campusfix-cf7b.onrender.com/api";

export async function getIssues() {
  const res = await fetch(`${BASE_URL}/issues`);
  if (!res.ok) throw new Error("Failed to load issues");
  return res.json();
}

export async function createIssue(issue) {
  const res = await fetch(`${BASE_URL}/issues`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(issue),
  });
  if (!res.ok) throw new Error("Failed to create issue");
  return res.json();
}

export async function updateIssue(id, updates) {
  const res = await fetch(`${BASE_URL}/issues/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update issue");
  return res.json();
}

export async function deleteIssue(id) {
  const res = await fetch(`${BASE_URL}/issues/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete issue");
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Login failed");
  }
  return res.json();
}

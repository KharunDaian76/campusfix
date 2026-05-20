/**
 * Issue Controller
 *
 * Each function below handles one API action for issues.
 * Data is stored inside a simple JSON file: server/data/issues.json
 *
 * No database is used - we just read and write the file
 * so beginners can clearly see what is happening.
 */

const fs = require("fs");
const path = require("path");

const dataFilePath = path.join(__dirname, "..", "data", "issues.json");

function readIssues() {
  const fileContent = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(fileContent);
}

function writeIssues(issues) {
  fs.writeFileSync(dataFilePath, JSON.stringify(issues, null, 2), "utf-8");
}

// GET /api/issues
function getAllIssues(req, res) {
  const issues = readIssues();
  res.json(issues);
}

// GET /api/issues/:id
function getIssueById(req, res) {
  const issues = readIssues();
  const issue = issues.find((item) => item.id === Number(req.params.id));

  if (!issue) {
    return res.status(404).json({ message: "Issue not found" });
  }

  res.json(issue);
}

// POST /api/issues
function createIssue(req, res) {
  const { title, description, category, location, reportedBy } = req.body;

  if (!title || !description) {
    return res
      .status(400)
      .json({ message: "Title and description are required" });
  }

  const issues = readIssues();

  const nextId =
    issues.length > 0 ? Math.max(...issues.map((item) => item.id)) + 1 : 1;

  const newIssue = {
    id: nextId,
    title,
    description,
    category: category || "General",
    location: location || "Not specified",
    reportedBy: reportedBy || "anonymous@campus.edu",
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  issues.push(newIssue);
  writeIssues(issues);

  res.status(201).json(newIssue);
}

// PUT /api/issues/:id
function updateIssue(req, res) {
  const issues = readIssues();
  const id = Number(req.params.id);
  const index = issues.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Issue not found" });
  }

  const updatedIssue = {
    ...issues[index],
    ...req.body,
    id: issues[index].id, // never let the id change
  };

  issues[index] = updatedIssue;
  writeIssues(issues);

  res.json(updatedIssue);
}

// DELETE /api/issues/:id
function deleteIssue(req, res) {
  const issues = readIssues();
  const id = Number(req.params.id);
  const newIssues = issues.filter((item) => item.id !== id);

  if (newIssues.length === issues.length) {
    return res.status(404).json({ message: "Issue not found" });
  }

  writeIssues(newIssues);
  res.json({ message: "Issue deleted successfully" });
}

module.exports = {
  getAllIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue,
};

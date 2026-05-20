/**
 * CampusFix Backend - Express server entry point.
 *
 * This file:
 *   1. Creates the Express app
 *   2. Adds basic middleware (JSON parsing + CORS)
 *   3. Mounts our route files (issues + auth)
 *   4. Starts the server on the chosen port
 *
 * Keep this file small and readable.
 */

const express = require("express");
const cors = require("cors");

const issueRoutes = require("./routes/issueRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to the CampusFix API" });
});

app.use("/api/issues", issueRoutes);
app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`CampusFix backend running on http://localhost:${PORT}`);
});

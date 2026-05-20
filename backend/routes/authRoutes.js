/**
 * Auth Routes
 *
 * Mounted in server.js under: /api/auth
 * Only contains a simple login endpoint.
 */

const express = require("express");
const router = express.Router();

const { login } = require("../controllers/authController");

router.post("/login", login);

module.exports = router;

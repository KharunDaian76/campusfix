/**
 * Auth Controller
 *
 * NOTE: This is a beginner-friendly placeholder.
 * No real authentication library, JWT, or database is used.
 *
 * We simply check the email/password against a small hardcoded list
 * and return the matching user "role". In a real project you would
 * replace this with proper authentication.
 */

const fakeUsers = [
  {
    email: "student@campus.edu",
    password: "student123",
    name: "Sample Student",
    role: "student",
  },
  {
    email: "admin@campus.edu",
    password: "admin123",
    name: "Campus Admin",
    role: "admin",
  },
];

// POST /api/auth/login
function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  const user = fakeUsers.find(
    (item) => item.email === email && item.password === password
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({
    message: "Login successful",
    user: {
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
}

module.exports = {
  login,
};

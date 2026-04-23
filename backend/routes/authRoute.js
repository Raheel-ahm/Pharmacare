const express = require("express");
const router = express.Router();
const {
  register,
  login,
  getMe,
} = require("../controllers/authController");
const {
  validateRegister,
  validateLogin,
} = require("../validators/userValidator");
const { protect } = require("../middleware/auth");

// POST   /api/auth/register   → Register new user
router.post("/register", validateRegister, register);

// POST   /api/auth/login      → Login user
router.post("/login", validateLogin, login);

// GET    /api/auth/me         → Get current user profile (protected)
router.get("/me", protect, getMe);

module.exports = router;

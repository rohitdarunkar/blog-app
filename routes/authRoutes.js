const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");

// routes
router.post("/login", authController.login);
router.post("/register", authController.signup);

module.exports = router; // ✅ VERY IMPORTANT
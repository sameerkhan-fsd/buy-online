const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { getProfile } = require("../controllers/authController");

router.post("/register", authController.register_user);

router.post("/login", authController.login_user);

// Profile route (GET) – Requires authentication with JWT token
router.get('/:id', getProfile);

module.exports = router;

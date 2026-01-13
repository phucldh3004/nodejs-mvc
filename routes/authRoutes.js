const express = require("express")
const router = express.Router()
const AuthController = require("../src/controllers/authController")

// Login
router.post("/login", AuthController.login)

// Register
router.post("/register", AuthController.register)

// Verify token
router.get("/verify", AuthController.verifyToken)

// Logout
router.post("/logout", AuthController.logout)

module.exports = router


const express = require("express")
const router = express.Router()
const UserController = require("../src/controllers/userController")
const { validateUserCreation, validateUserId } = require("../src/middleware/validator")

// Get all users
router.get("/", UserController.getAllUsers)

// Get user by ID
router.get("/:id", validateUserId, UserController.getUserById)

// Create new user
router.post("/", validateUserCreation, UserController.createUser)

// Update user
router.put("/:id", validateUserId, UserController.updateUser)

// Delete user
router.delete("/:id", validateUserId, UserController.deleteUser)

module.exports = router


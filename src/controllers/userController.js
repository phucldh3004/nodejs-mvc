const UserModel = require("../models/userModel")

class UserController {
  // Get all users
  static getAllUsers(req, res) {
    UserModel.getAllUsers((err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error fetching users",
          error: err.message
        })
      }
      res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: results
      })
    })
  }

  // Get user by ID
  static getUserById(req, res) {
    const { id } = req.params
    UserModel.getUserById(id, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error fetching user",
          error: err.message
        })
      }
      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        })
      }
      res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: results[0]
      })
    })
  }

  // Create new user
  static createUser(req, res) {
    const userData = req.body
    
    // Basic validation
    if (!userData.email || !userData.name) {
      return res.status(400).json({
        success: false,
        message: "Email and name are required"
      })
    }

    UserModel.createUser(userData, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error creating user",
          error: err.message
        })
      }
      res.status(201).json({
        success: true,
        message: "User created successfully",
        data: {
          id: results.insertId,
          ...userData
        }
      })
    })
  }

  // Update user
  static updateUser(req, res) {
    const { id } = req.params
    const userData = req.body

    UserModel.updateUser(id, userData, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error updating user",
          error: err.message
        })
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        })
      }
      res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: {
          id,
          ...userData
        }
      })
    })
  }

  // Delete user
  static deleteUser(req, res) {
    const { id } = req.params

    UserModel.deleteUser(id, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error deleting user",
          error: err.message
        })
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found"
        })
      }
      res.status(200).json({
        success: true,
        message: "User deleted successfully"
      })
    })
  }
}

module.exports = UserController


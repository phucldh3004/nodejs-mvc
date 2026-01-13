const UserModel = require("../models/userModel")

class UserService {
  // Business logic for user operations can go here

  // Example: Validate user data before creating
  static validateUserData(userData) {
    const errors = []

    if (!userData.email) {
      errors.push("Email is required")
    } else if (!this.isValidEmail(userData.email)) {
      errors.push("Invalid email format")
    }

    if (!userData.name) {
      errors.push("Name is required")
    } else if (userData.name.length < 2) {
      errors.push("Name must be at least 2 characters")
    }

    return errors
  }

  // Email validation helper
  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Example: Check if email already exists
  static checkEmailExists(email, callback) {
    UserModel.findByEmail(email, (err, results) => {
      if (err) {
        return callback(err, null)
      }
      callback(null, results.length > 0)
    })
  }
}

module.exports = UserService


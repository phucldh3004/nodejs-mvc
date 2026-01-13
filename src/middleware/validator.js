// Middleware for request validation
const UserService = require("../services/userService")

// Validate user creation
const validateUserCreation = (req, res, next) => {
  const errors = UserService.validateUserData(req.body)
  
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors
    })
  }
  
  next()
}

// Validate user ID parameter
const validateUserId = (req, res, next) => {
  const { id } = req.params
  
  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID"
    })
  }
  
  next()
}

module.exports = {
  validateUserCreation,
  validateUserId
}


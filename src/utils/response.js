// Utility functions for consistent API responses

/**
 * Success response helper
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Success message
 * @param {*} data - Response data
 */
const successResponse = (res, statusCode, message, data = null) => {
  const response = {
    success: true,
    message: message
  }
  
  if (data !== null) {
    response.data = data
  }
  
  return res.status(statusCode).json(response)
}

/**
 * Error response helper
 * @param {Object} res - Express response object
 * @param {Number} statusCode - HTTP status code
 * @param {String} message - Error message
 * @param {*} error - Error details
 */
const errorResponse = (res, statusCode, message, error = null) => {
  const response = {
    success: false,
    message: message
  }
  
  if (error && process.env.NODE_ENV === "development") {
    response.error = error
  }
  
  return res.status(statusCode).json(response)
}

/**
 * Validation error response
 * @param {Object} res - Express response object
 * @param {Array} errors - Array of validation errors
 */
const validationErrorResponse = (res, errors) => {
  return res.status(400).json({
    success: false,
    message: "Validation failed",
    errors: errors
  })
}

module.exports = {
  successResponse,
  errorResponse,
  validationErrorResponse
}


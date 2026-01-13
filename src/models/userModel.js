const connection = require("../config/database")

class UserModel {
  // Get all users
  static getAllUsers(callback) {
    const query = "SELECT * FROM Users"
    connection.query(query, callback)
  }

  // Get user by ID
  static getUserById(id, callback) {
    const query = "SELECT * FROM Users WHERE id = ?"
    connection.query(query, [id], callback)
  }

  // Create new user
  static createUser(userData, callback) {
    const query = "INSERT INTO Users SET ?"
    connection.query(query, userData, callback)
  }

  // Update user
  static updateUser(id, userData, callback) {
    const query = "UPDATE Users SET ? WHERE id = ?"
    connection.query(query, [userData, id], callback)
  }

  // Delete user
  static deleteUser(id, callback) {
    const query = "DELETE FROM Users WHERE id = ?"
    connection.query(query, [id], callback)
  }

  // Find user by email
  static findByEmail(email, callback) {
    const query = "SELECT * FROM Users WHERE email = ?"
    connection.query(query, [email], callback)
  }
}

module.exports = UserModel


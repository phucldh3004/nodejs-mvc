const connection = require("../config/database")

class ProductModel {
  // Get all products
  static getAllProducts(callback) {
    const query = "SELECT * FROM Products"
    connection.query(query, callback)
  }

  // Get product by ID
  static getProductById(id, callback) {
    const query = "SELECT * FROM Products WHERE id = ?"
    connection.query(query, [id], callback)
  }

  // Create new product
  static createProduct(productData, callback) {
    const query = "INSERT INTO Products SET ?"
    connection.query(query, productData, callback)
  }

  // Update product
  static updateProduct(id, productData, callback) {
    const query = "UPDATE Products SET ? WHERE id = ?"
    connection.query(query, [productData, id], callback)
  }

  // Delete product
  static deleteProduct(id, callback) {
    const query = "DELETE FROM Products WHERE id = ?"
    connection.query(query, [id], callback)
  }

  // Search products by name
  static searchByName(name, callback) {
    const query = "SELECT * FROM Products WHERE name LIKE ?"
    connection.query(query, [`%${name}%`], callback)
  }
}

module.exports = ProductModel


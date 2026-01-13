const ProductModel = require("../models/productModel")

class ProductController {
  // Get all products
  static getAllProducts(req, res) {
    ProductModel.getAllProducts((err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error fetching products",
          error: err.message
        })
      }
      res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        data: results
      })
    })
  }

  // Get product by ID
  static getProductById(req, res) {
    const { id } = req.params
    ProductModel.getProductById(id, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error fetching product",
          error: err.message
        })
      }
      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        })
      }
      res.status(200).json({
        success: true,
        message: "Product fetched successfully",
        data: results[0]
      })
    })
  }

  // Create new product
  static createProduct(req, res) {
    const productData = req.body
    
    if (!productData.name || !productData.price) {
      return res.status(400).json({
        success: false,
        message: "Name and price are required"
      })
    }

    ProductModel.createProduct(productData, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error creating product",
          error: err.message
        })
      }
      res.status(201).json({
        success: true,
        message: "Product created successfully",
        data: {
          id: results.insertId,
          ...productData
        }
      })
    })
  }

  // Update product
  static updateProduct(req, res) {
    const { id } = req.params
    const productData = req.body

    ProductModel.updateProduct(id, productData, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error updating product",
          error: err.message
        })
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        })
      }
      res.status(200).json({
        success: true,
        message: "Product updated successfully",
        data: {
          id,
          ...productData
        }
      })
    })
  }

  // Delete product
  static deleteProduct(req, res) {
    const { id } = req.params

    ProductModel.deleteProduct(id, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error deleting product",
          error: err.message
        })
      }
      if (results.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: "Product not found"
        })
      }
      res.status(200).json({
        success: true,
        message: "Product deleted successfully"
      })
    })
  }

  // Search products
  static searchProducts(req, res) {
    const { name } = req.query
    
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Search name is required"
      })
    }

    ProductModel.searchByName(name, (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: "Error searching products",
          error: err.message
        })
      }
      res.status(200).json({
        success: true,
        message: "Search completed",
        data: results
      })
    })
  }
}

module.exports = ProductController


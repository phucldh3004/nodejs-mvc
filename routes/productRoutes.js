const express = require("express")
const router = express.Router()
const ProductController = require("../src/controllers/productController")

// Search products (must be before /:id to avoid conflict)
router.get("/search", ProductController.searchProducts)

// Get all products
router.get("/", ProductController.getAllProducts)

// Get product by ID
router.get("/:id", ProductController.getProductById)

// Create new product
router.post("/", ProductController.createProduct)

// Update product
router.put("/:id", ProductController.updateProduct)

// Delete product
router.delete("/:id", ProductController.deleteProduct)

module.exports = router


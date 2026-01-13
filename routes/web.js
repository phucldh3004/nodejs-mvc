const express = require("express")
const router = express.Router()
const path = require("path")
const userRoutes = require("./userRoutes")
const productRoutes = require("./productRoutes")
const authRoutes = require("./authRoutes")

// Home route
router.get("/", (req, res) => {
  res.json({
    message: "Welcome to Node.js MySQL Backend API",
    status: "running",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      products: "/api/products",
      auth: "/api/auth",
      login: "/login",
      register: "/register",
      health: "/health"
    }
  })
})

// Health check route
router.get("/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString()
  })
})

// View routes
router.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/login.html"))
})

router.get("/register", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/register.html"))
})

router.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/dashboard.html"))
})

router.get("/users", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/users.html"))
})

router.get("/products", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/products.html"))
})

// API routes
router.use("/api/auth", authRoutes)
router.use("/api/users", userRoutes)
router.use("/api/products", productRoutes)

module.exports = router


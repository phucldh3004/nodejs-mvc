require("dotenv").config()
const express = require("express")
const configViewEngine = require("./config/viewEngine")
const webRoutes = require("./routes/web")
const { errorHandler, notFoundHandler } = require("./src/middleware/errorHandler")

const app = express()
const port = process.env.PORT || 8888
const host = process.env.HOST || "localhost"

// Configure view engine and middleware
configViewEngine(app)

// Routes
app.use("/", webRoutes)

// Error handling middleware (must be after routes)
app.use(notFoundHandler)
app.use(errorHandler)

// Database connection (using connection pool)
require("./src/config/database")

// Start server
app.listen(port, () => {
  console.log("=".repeat(50))
  console.log(`🚀 Server is running on http://${host}:${port}`)
  console.log(`📍 API endpoints:`)
  console.log(`   - Users: http://${host}:${port}/api/users`)
  console.log(`   - Products: http://${host}:${port}/api/products`)
  console.log(`   - Health: http://${host}:${port}/health`)
  console.log("=".repeat(50))
})


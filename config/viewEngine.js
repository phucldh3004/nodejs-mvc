const express = require("express")

const configViewEngine = (app) => {
  // Config static files (css, js, images)
  app.use(express.static("public"))
  
  // Parse JSON body
  app.use(express.json())
  
  // Parse URL-encoded body
  app.use(express.urlencoded({ extended: true }))
}

module.exports = configViewEngine



const UserModel = require("../models/userModel")
const { successResponse, errorResponse } = require("../utils/response")
const { HTTP_STATUS, MESSAGES } = require("../constants")

class AuthController {
  // Login
  static login(req, res) {
    const { email, password } = req.body

    // Validation
    if (!email || !password) {
      return errorResponse(res, HTTP_STATUS.BAD_REQUEST, "Email và mật khẩu là bắt buộc")
    }

    // Find user by email
    UserModel.findByEmail(email, (err, results) => {
      if (err) {
        return errorResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, "Lỗi khi đăng nhập", err.message)
      }

      if (results.length === 0) {
        return errorResponse(res, HTTP_STATUS.UNAUTHORIZED, "Email hoặc mật khẩu không đúng")
      }

      const user = results[0]

      // TODO: In production, compare hashed passwords
      // For now, we'll do simple comparison (NOT SECURE - for demo only)
      // You should use bcrypt to hash and compare passwords
      // const isPasswordValid = await bcrypt.compare(password, user.password)

      // Demo: Just check if user exists
      // In real app: Add password field to Users table and verify it

      // Generate token (simplified - in production use JWT)
      const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64")

      return successResponse(res, HTTP_STATUS.OK, "Đăng nhập thành công", {
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        },
        token: token
      })
    })
  }

  // Register
  static register(req, res) {
    const { name, email, password } = req.body

    // Validation
    if (!name || !email || !password) {
      return errorResponse(res, HTTP_STATUS.BAD_REQUEST, "Tên, email và mật khẩu là bắt buộc")
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return errorResponse(res, HTTP_STATUS.BAD_REQUEST, "Email không hợp lệ")
    }

    // Password validation
    if (password.length < 6) {
      return errorResponse(res, HTTP_STATUS.BAD_REQUEST, "Mật khẩu phải có ít nhất 6 ký tự")
    }

    // Check if email already exists
    UserModel.findByEmail(email, (err, results) => {
      if (err) {
        return errorResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, "Lỗi khi kiểm tra email", err.message)
      }

      if (results.length > 0) {
        return errorResponse(res, HTTP_STATUS.BAD_REQUEST, "Email đã được sử dụng")
      }

      // TODO: Hash password before saving
      // const hashedPassword = await bcrypt.hash(password, 10)

      // Create user
      const userData = {
        name: name,
        email: email
        // password: hashedPassword // TODO: Add password field
      }

      UserModel.createUser(userData, (err, results) => {
        if (err) {
          return errorResponse(res, HTTP_STATUS.INTERNAL_SERVER_ERROR, "Lỗi khi tạo tài khoản", err.message)
        }

        return successResponse(res, HTTP_STATUS.CREATED, "Đăng ký thành công", {
          user: {
            id: results.insertId,
            name: name,
            email: email
          }
        })
      })
    })
  }

  // Verify token
  static verifyToken(req, res) {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse(res, HTTP_STATUS.UNAUTHORIZED, "Token không hợp lệ")
    }

    const token = authHeader.substring(7)

    try {
      // TODO: Verify JWT token
      // For now, just decode the demo token
      const decoded = Buffer.from(token, "base64").toString("utf-8")
      const [userId] = decoded.split(":")

      UserModel.getUserById(userId, (err, results) => {
        if (err || results.length === 0) {
          return errorResponse(res, HTTP_STATUS.UNAUTHORIZED, "Token không hợp lệ")
        }

        const user = results[0]
        return successResponse(res, HTTP_STATUS.OK, "Token hợp lệ", {
          user: {
            id: user.id,
            name: user.name,
            email: user.email
          }
        })
      })
    } catch (error) {
      return errorResponse(res, HTTP_STATUS.UNAUTHORIZED, "Token không hợp lệ")
    }
  }

  // Logout
  static logout(req, res) {
    // In a real app with JWT, you might want to:
    // - Add token to blacklist
    // - Clear session
    // For this demo, just return success
    return successResponse(res, HTTP_STATUS.OK, "Đăng xuất thành công")
  }
}

module.exports = AuthController


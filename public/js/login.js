// Login page JavaScript

// Toggle password visibility
const togglePassword = document.getElementById("togglePassword")
const passwordInput = document.getElementById("password")

togglePassword.addEventListener("click", function () {
  const type = passwordInput.getAttribute("type") === "password" ? "text" : "password"
  passwordInput.setAttribute("type", type)

  // Toggle icon
  const icon = this.querySelector("i")
  icon.classList.toggle("fa-eye")
  icon.classList.toggle("fa-eye-slash")
})

// Show alert message
function showAlert(message, type = "error") {
  const alert = document.getElementById("alert")
  const alertMessage = document.getElementById("alert-message")

  alertMessage.textContent = message
  alert.className = "alert"

  if (type === "success") {
    alert.classList.add("success")
  }

  alert.style.display = "flex"

  // Auto hide after 5 seconds
  setTimeout(() => {
    alert.style.display = "none"
  }, 5000)
}

// Handle form submission
const loginForm = document.getElementById("loginForm")
const btnLogin = document.getElementById("btnLogin")
const btnText = document.getElementById("btnText")
const btnSpinner = document.getElementById("btnSpinner")

loginForm.addEventListener("submit", async function (e) {
  e.preventDefault()

  // Get form data
  const email = document.getElementById("email").value
  const password = document.getElementById("password").value
  const remember = document.getElementById("remember").checked

  // Validate
  if (!email || !password) {
    showAlert("Vui lòng nhập đầy đủ thông tin!", "error")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    showAlert("Email không hợp lệ!", "error")
    return
  }

  // Show loading
  btnLogin.disabled = true
  btnText.style.display = "none"
  btnSpinner.style.display = "inline-block"

  try {
    // Call API login
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        password: password,
        remember: remember
      })
    })

    const data = await response.json()

    if (response.ok && data.success && data.data) {
      // Success
      showAlert("Đăng nhập thành công!", "success")

      // Save token if exists

      localStorage.setItem("token", data.data?.token || "abc")

      const user = data.data?.user
      if (user) {
        localStorage.setItem("user", JSON.stringify(user))
      }

      // Redirect after 1 second
      setTimeout(() => {
        window.location.href = "/dashboard"
      }, 500)
    } else {
      // Error
      showAlert(data.message || "Đăng nhập thất bại!", "error")
    }
  } catch (error) {
    console.error("Login error:", error)
    showAlert("Có lỗi xảy ra. Vui lòng thử lại!", "error")
  } finally {
    // Hide loading
    btnLogin.disabled = false
    btnText.style.display = "inline"
    btnSpinner.style.display = "none"
  }
})

// Social login handlers
document.querySelectorAll(".social-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const provider = this.classList.contains("google") ? "Google" : "Facebook"
    showAlert(`Đăng nhập với ${provider} đang được phát triển...`, "error")
  })
})

// Forgot password handler
document.querySelector(".forgot-password").addEventListener("click", function (e) {
  e.preventDefault()
  showAlert("Tính năng quên mật khẩu đang được phát triển...", "error")
})

// Check if user is already logged in
window.addEventListener("load", function () {
  const token = localStorage.getItem("token")

  if (token) {
    // Verify token with API
    fetch("/api/auth/verify", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          // Already logged in, redirect to dashboard
          window.location.href = "/dashboard"
        }
      })
      .catch((error) => {
        console.error("Token verification error:", error)
      })
  }
})

// Add enter key support for form
passwordInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    loginForm.dispatchEvent(new Event("submit"))
  }
})

// Auto focus on email input
document.getElementById("email").focus()

// Demo credentials hint (for development only)
console.log("%c🔐 Demo Login", "color: #667eea; font-size: 16px; font-weight: bold;")
console.log("%cEmail: demo@example.com", "color: #666;")
console.log("%cPassword: demo123", "color: #666;")
console.log("%cNote: Bạn cần tạo API /api/auth/login để form hoạt động", "color: #f59e0b;")


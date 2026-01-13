// Register page JavaScript

// Toggle password visibility
const togglePassword = document.getElementById("togglePassword")
const toggleConfirmPassword = document.getElementById("toggleConfirmPassword")
const passwordInput = document.getElementById("password")
const confirmPasswordInput = document.getElementById("confirmPassword")

togglePassword.addEventListener("click", function () {
  togglePasswordVisibility(passwordInput, this)
})

toggleConfirmPassword.addEventListener("click", function () {
  togglePasswordVisibility(confirmPasswordInput, this)
})

function togglePasswordVisibility(input, button) {
  const type = input.getAttribute("type") === "password" ? "text" : "password"
  input.setAttribute("type", type)

  // Toggle icon
  const icon = button.querySelector("i")
  icon.classList.toggle("fa-eye")
  icon.classList.toggle("fa-eye-slash")
}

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
const registerForm = document.getElementById("registerForm")
const btnRegister = document.getElementById("btnRegister")
const btnText = document.getElementById("btnText")
const btnSpinner = document.getElementById("btnSpinner")

registerForm.addEventListener("submit", async function (e) {
  e.preventDefault()

  // Get form data
  const name = document.getElementById("name").value.trim()
  const email = document.getElementById("email").value.trim()
  const password = document.getElementById("password").value
  const confirmPassword = document.getElementById("confirmPassword").value
  const terms = document.getElementById("terms").checked

  // Validate
  if (!name || !email || !password || !confirmPassword) {
    showAlert("Vui lòng nhập đầy đủ thông tin!", "error")
    return
  }

  // Name validation
  if (name.length < 2) {
    showAlert("Tên phải có ít nhất 2 ký tự!", "error")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    showAlert("Email không hợp lệ!", "error")
    return
  }

  // Password validation
  if (password.length < 6) {
    showAlert("Mật khẩu phải có ít nhất 6 ký tự!", "error")
    return
  }

  // Confirm password validation
  if (password !== confirmPassword) {
    showAlert("Mật khẩu xác nhận không khớp!", "error")
    return
  }

  // Terms validation
  if (!terms) {
    showAlert("Bạn phải đồng ý với điều khoản sử dụng!", "error")
    return
  }

  // Show loading
  btnRegister.disabled = true
  btnText.style.display = "none"
  btnSpinner.style.display = "inline-block"

  try {
    // Call API register
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password
      })
    })

    const data = await response.json()

    if (response.ok && data.success) {
      // Success
      showAlert("Đăng ký thành công! Đang chuyển đến trang đăng nhập...", "success")

      // Redirect to login after 2 seconds
      setTimeout(() => {
        window.location.href = "/login"
      }, 2000)
    } else {
      // Error
      showAlert(data.message || "Đăng ký thất bại!", "error")
    }
  } catch (error) {
    console.error("Register error:", error)
    showAlert("Có lỗi xảy ra. Vui lòng thử lại!", "error")
  } finally {
    // Hide loading
    btnRegister.disabled = false
    btnText.style.display = "inline"
    btnSpinner.style.display = "none"
  }
})

// Social register handlers
document.querySelectorAll(".social-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const provider = this.classList.contains("google") ? "Google" : "Facebook"
    showAlert(`Đăng ký với ${provider} đang được phát triển...`, "error")
  })
})

// Password strength indicator
passwordInput.addEventListener("input", function () {
  const password = this.value

  // You can add password strength indicator here
  // For example: weak, medium, strong
})

// Auto focus on name input
document.getElementById("name").focus()

console.log("%c📝 Register Form", "color: #667eea; font-size: 16px; font-weight: bold;")
console.log("%cĐiền form và submit để đăng ký tài khoản mới", "color: #666;")


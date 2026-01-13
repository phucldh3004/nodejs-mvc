// Users Management JavaScript

// Check authentication
const token = localStorage.getItem("token")
if (!token) {
  window.location.href = "/login"
}

// Global variables
let currentUserId = null
let usersData = []

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  loadUserInfo()
  loadUsers()
  setupEventListeners()
})

// Setup event listeners
function setupEventListeners() {
  // Add user button
  document.getElementById("btnAddUser").addEventListener("click", openAddModal)

  // Search input
  document.getElementById("searchInput").addEventListener("input", handleSearch)

  // Form submit
  document.getElementById("userForm").addEventListener("submit", handleSubmit)

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", handleLogout)
}

// Load current user info
async function loadUserInfo() {
  try {
    const response = await fetch("/api/auth/verify", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    const data = await response.json()
    if (data.success && data.data.user) {
      const user = data.data.user
      document.getElementById("userAvatar").textContent = user.name.charAt(0).toUpperCase()
      document.getElementById("userEmail").textContent = user.email
    }
  } catch (error) {
    console.error("Error loading user info:", error)
  }
}

// Load all users
async function loadUsers() {
  try {
    const response = await fetch("/api/users")
    const data = await response.json()

    if (data.success && data.data) {
      usersData = data.data
      renderUsers(usersData)
      document.getElementById("totalCount").textContent = `${usersData.length} users`
    } else {
      showAlert("Không thể tải danh sách users", "error")
    }
  } catch (error) {
    console.error("Error loading users:", error)
    showAlert("Lỗi khi tải dữ liệu: " + error.message, "error")
  }
}

// Render users table
function renderUsers(users) {
  const tbody = document.getElementById("usersTableBody")

  if (users.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center text-muted">
          <i class="fas fa-inbox"></i>
          <p>Không có dữ liệu</p>
        </td>
      </tr>
    `
    return
  }

  tbody.innerHTML = users
    .map(
      (user) => `
    <tr>
      <td>${user.id}</td>
      <td>${user.name || "-"}</td>
      <td>${user.email || "-"}</td>
      <td>${user.phone || "-"}</td>
      <td>${user.address || "-"}</td>
      <td>${user.created_at ? new Date(user.created_at).toLocaleDateString("vi-VN") : "-"}</td>
      <td>
        <button class="action-btn btn-edit" onclick="openEditModal(${user.id})">
          <i class="fas fa-edit"></i> Sửa
        </button>
        <button class="action-btn btn-delete" onclick="openDeleteModal(${user.id})">
          <i class="fas fa-trash"></i> Xóa
        </button>
      </td>
    </tr>
  `
    )
    .join("")
}

// Handle search
function handleSearch(e) {
  const searchTerm = e.target.value.toLowerCase().trim()

  if (!searchTerm) {
    renderUsers(usersData)
    return
  }

  const filtered = usersData.filter(
    (user) => user.name?.toLowerCase().includes(searchTerm) || user.email?.toLowerCase().includes(searchTerm)
  )

  renderUsers(filtered)
}

// Open add modal
function openAddModal() {
  document.getElementById("modalTitle").textContent = "Thêm User Mới"
  document.getElementById("userId").value = ""
  document.getElementById("userForm").reset()
  document.getElementById("btnSubmitText").textContent = "Thêm"
  document.getElementById("userModal").classList.add("show")
}

// Open edit modal
async function openEditModal(id) {
  currentUserId = id

  try {
    const response = await fetch(`/api/users/${id}`)
    const data = await response.json()

    if (data.success && data.data) {
      const user = data.data
      document.getElementById("modalTitle").textContent = "Sửa User"
      document.getElementById("userId").value = user.id
      document.getElementById("userName").value = user.name || ""
      document.getElementById("userEmail").value = user.email || ""
      document.getElementById("userPhone").value = user.phone || ""
      document.getElementById("userAddress").value = user.address || ""
      document.getElementById("btnSubmitText").textContent = "Cập nhật"
      document.getElementById("userModal").classList.add("show")
    } else {
      showAlert("Không thể tải thông tin user", "error")
    }
  } catch (error) {
    console.error("Error loading user:", error)
    showAlert("Lỗi khi tải dữ liệu: " + error.message, "error")
  }
}

// Close modal
function closeModal() {
  document.getElementById("userModal").classList.remove("show")
  document.getElementById("userForm").reset()
  currentUserId = null
}

// Handle form submit
async function handleSubmit(e) {
  e.preventDefault()

  const userId = document.getElementById("userId").value
  const userData = {
    name: document.getElementById("userName").value.trim(),
    email: document.getElementById("userEmail").value.trim(),
    phone: document.getElementById("userPhone").value.trim(),
    address: document.getElementById("userAddress").value.trim()
  }

  // Validation
  if (!userData.name || !userData.email) {
    showAlert("Vui lòng nhập đầy đủ thông tin bắt buộc", "error")
    return
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(userData.email)) {
    showAlert("Email không hợp lệ", "error")
    return
  }

  const btnSubmit = document.getElementById("btnSubmit")
  btnSubmit.disabled = true
  btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xử lý...'

  try {
    let response
    if (userId) {
      // Update existing user
      response = await fetch(`/api/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      })
    } else {
      // Create new user
      response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
      })
    }

    const data = await response.json()

    if (data.success) {
      showAlert(userId ? "Cập nhật user thành công!" : "Thêm user thành công!", "success")
      closeModal()
      loadUsers()
    } else {
      showAlert(data.message || "Có lỗi xảy ra", "error")
    }
  } catch (error) {
    console.error("Error saving user:", error)
    showAlert("Lỗi khi lưu dữ liệu: " + error.message, "error")
  } finally {
    btnSubmit.disabled = false
    btnSubmit.innerHTML = `<i class="fas fa-save"></i> <span id="btnSubmitText">${userId ? "Cập nhật" : "Thêm"}</span>`
  }
}

// Open delete modal
function openDeleteModal(id) {
  currentUserId = id
  document.getElementById("deleteModal").classList.add("show")
}

// Close delete modal
function closeDeleteModal() {
  document.getElementById("deleteModal").classList.remove("show")
  currentUserId = null
}

// Confirm delete
document.getElementById("btnConfirmDelete").addEventListener("click", async function () {
  if (!currentUserId) return

  this.disabled = true
  this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xóa...'

  try {
    const response = await fetch(`/api/users/${currentUserId}`, {
      method: "DELETE"
    })

    const data = await response.json()

    if (data.success) {
      showAlert("Xóa user thành công!", "success")
      closeDeleteModal()
      loadUsers()
    } else {
      showAlert(data.message || "Không thể xóa user", "error")
    }
  } catch (error) {
    console.error("Error deleting user:", error)
    showAlert("Lỗi khi xóa: " + error.message, "error")
  } finally {
    this.disabled = false
    this.innerHTML = '<i class="fas fa-trash"></i> Xóa'
  }
})

// Handle logout
async function handleLogout() {
  try {
    await fetch("/api/auth/logout", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    localStorage.removeItem("token")
    localStorage.removeItem("remember")
    window.location.href = "/login"
  } catch (error) {
    console.error("Logout error:", error)
    localStorage.removeItem("token")
    window.location.href = "/login"
  }
}

// Show alert message
function showAlert(message, type = "info") {
  const alert = document.getElementById("alert")
  const alertMessage = document.getElementById("alertMessage")

  alertMessage.textContent = message
  alert.className = "alert " + type
  alert.style.display = "flex"

  // Auto hide after 5 seconds
  setTimeout(() => {
    alert.style.display = "none"
  }, 5000)
}

// Close modal when clicking outside
window.onclick = function (event) {
  const userModal = document.getElementById("userModal")
  const deleteModal = document.getElementById("deleteModal")

  if (event.target === userModal) {
    closeModal()
  }
  if (event.target === deleteModal) {
    closeDeleteModal()
  }
}

console.log("%c👥 Users Management Page Loaded", "color: #667eea; font-size: 16px; font-weight: bold;")


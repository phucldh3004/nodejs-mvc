// Products Management JavaScript

// Check authentication
const token = localStorage.getItem("token")
if (!token) {
  window.location.href = "/login"
}

// Global variables
let currentProductId = null
let productsData = []

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  loadUserInfo()
  loadProducts()
  setupEventListeners()
})

// Setup event listeners
function setupEventListeners() {
  document.getElementById("btnAddProduct").addEventListener("click", openAddModal)
  document.getElementById("searchInput").addEventListener("input", handleSearch)
  document.getElementById("productForm").addEventListener("submit", handleSubmit)
  document.getElementById("logoutBtn").addEventListener("click", handleLogout)
}

// Load current user info
async function loadUserInfo() {
  try {
    const response = await fetch("/api/auth/verify", {
      headers: { Authorization: `Bearer ${token}` }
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

// Load all products
async function loadProducts() {
  try {
    const response = await fetch("/api/products")
    const data = await response.json()

    if (data.success && data.data) {
      productsData = data.data
      renderProducts(productsData)
      document.getElementById("totalCount").textContent = `${productsData.length} products`
    } else {
      showAlert("Không thể tải danh sách products", "error")
    }
  } catch (error) {
    console.error("Error loading products:", error)
    showAlert("Lỗi khi tải dữ liệu: " + error.message, "error")
  }
}

// Render products table
function renderProducts(products) {
  const tbody = document.getElementById("productsTableBody")

  if (products.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center text-muted">
          <i class="fas fa-inbox"></i>
          <p>Không có dữ liệu</p>
        </td>
      </tr>
    `
    return
  }

  tbody.innerHTML = products
    .map(
      (product) => `
    <tr>
      <td>${product.id}</td>
      <td>${product.name || "-"}</td>
      <td>${product.price ? Number(product.price).toLocaleString("vi-VN") + "đ" : "-"}</td>
      <td>${
        product.description
          ? product.description.length > 50
            ? product.description.substring(0, 50) + "..."
            : product.description
          : "-"
      }</td>
      <td>${product.stock || 0}</td>
      <td>${product.category || "-"}</td>
      <td>${product.created_at ? new Date(product.created_at).toLocaleDateString("vi-VN") : "-"}</td>
      <td>
        <button class="action-btn btn-edit" onclick="openEditModal(${product.id})">
          <i class="fas fa-edit"></i> Sửa
        </button>
        <button class="action-btn btn-delete" onclick="openDeleteModal(${product.id})">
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
    renderProducts(productsData)
    return
  }

  const filtered = productsData.filter(
    (product) =>
      product.name?.toLowerCase().includes(searchTerm) ||
      product.category?.toLowerCase().includes(searchTerm) ||
      product.description?.toLowerCase().includes(searchTerm)
  )

  renderProducts(filtered)
}

// Open add modal
function openAddModal() {
  document.getElementById("modalTitle").textContent = "Thêm Product Mới"
  document.getElementById("productId").value = ""
  document.getElementById("productForm").reset()
  document.getElementById("btnSubmitText").textContent = "Thêm"
  document.getElementById("productModal").classList.add("show")
}

// Open edit modal
async function openEditModal(id) {
  currentProductId = id

  try {
    const response = await fetch(`/api/products/${id}`)
    const data = await response.json()

    if (data.success && data.data) {
      const product = data.data
      document.getElementById("modalTitle").textContent = "Sửa Product"
      document.getElementById("productId").value = product.id
      document.getElementById("productName").value = product.name || ""
      document.getElementById("productPrice").value = product.price || ""
      document.getElementById("productDescription").value = product.description || ""
      document.getElementById("productStock").value = product.stock || 0
      document.getElementById("productCategory").value = product.category || ""
      document.getElementById("btnSubmitText").textContent = "Cập nhật"
      document.getElementById("productModal").classList.add("show")
    } else {
      showAlert("Không thể tải thông tin product", "error")
    }
  } catch (error) {
    console.error("Error loading product:", error)
    showAlert("Lỗi khi tải dữ liệu: " + error.message, "error")
  }
}

// Close modal
function closeModal() {
  document.getElementById("productModal").classList.remove("show")
  document.getElementById("productForm").reset()
  currentProductId = null
}

// Handle form submit
async function handleSubmit(e) {
  e.preventDefault()

  const productId = document.getElementById("productId").value
  const productData = {
    name: document.getElementById("productName").value.trim(),
    price: parseFloat(document.getElementById("productPrice").value),
    description: document.getElementById("productDescription").value.trim(),
    stock: parseInt(document.getElementById("productStock").value) || 0,
    category: document.getElementById("productCategory").value.trim()
  }

  // Validation
  if (!productData.name || !productData.price) {
    showAlert("Vui lòng nhập đầy đủ thông tin bắt buộc", "error")
    return
  }

  if (productData.price < 0) {
    showAlert("Giá phải lớn hơn hoặc bằng 0", "error")
    return
  }

  const btnSubmit = document.getElementById("btnSubmit")
  btnSubmit.disabled = true
  btnSubmit.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xử lý...'

  try {
    let response
    if (productId) {
      response = await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData)
      })
    } else {
      response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData)
      })
    }

    const data = await response.json()

    if (data.success) {
      showAlert(productId ? "Cập nhật product thành công!" : "Thêm product thành công!", "success")
      closeModal()
      loadProducts()
    } else {
      showAlert(data.message || "Có lỗi xảy ra", "error")
    }
  } catch (error) {
    console.error("Error saving product:", error)
    showAlert("Lỗi khi lưu dữ liệu: " + error.message, "error")
  } finally {
    btnSubmit.disabled = false
    btnSubmit.innerHTML = `<i class="fas fa-save"></i> <span id="btnSubmitText">${
      productId ? "Cập nhật" : "Thêm"
    }</span>`
  }
}

// Open delete modal
function openDeleteModal(id) {
  currentProductId = id
  document.getElementById("deleteModal").classList.add("show")
}

// Close delete modal
function closeDeleteModal() {
  document.getElementById("deleteModal").classList.remove("show")
  currentProductId = null
}

// Confirm delete
document.getElementById("btnConfirmDelete").addEventListener("click", async function () {
  if (!currentProductId) return

  this.disabled = true
  this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang xóa...'

  try {
    const response = await fetch(`/api/products/${currentProductId}`, {
      method: "DELETE"
    })

    const data = await response.json()

    if (data.success) {
      showAlert("Xóa product thành công!", "success")
      closeDeleteModal()
      loadProducts()
    } else {
      showAlert(data.message || "Không thể xóa product", "error")
    }
  } catch (error) {
    console.error("Error deleting product:", error)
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
      headers: { Authorization: `Bearer ${token}` }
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

  setTimeout(() => {
    alert.style.display = "none"
  }, 5000)
}

// Close modal when clicking outside
window.onclick = function (event) {
  const productModal = document.getElementById("productModal")
  const deleteModal = document.getElementById("deleteModal")

  if (event.target === productModal) {
    closeModal()
  }
  if (event.target === deleteModal) {
    closeDeleteModal()
  }
}

console.log("%c📦 Products Management Page Loaded", "color: #667eea; font-size: 16px; font-weight: bold;")


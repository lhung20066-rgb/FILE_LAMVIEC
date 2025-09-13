// Mở modal và hiển thị form theo loại (login hoặc register)
function openModal(formId) {
  document.getElementById("authModal").style.display = "flex";

  // Ẩn tất cả form
  document.querySelectorAll(".form").forEach(f => f.classList.add("hidden"));

  // Hiện form theo id
  document.getElementById(formId).classList.remove("hidden");

  // Tạo captcha mới mỗi lần mở
  generateCaptcha("loginCaptcha");
  generateCaptcha("registerCaptcha");
}

// Đóng modal
function closeModal() {
  document.getElementById("authModal").style.display = "none";
}

// Chuyển đổi giữa login và register
function switchForm(formId) {
  document.querySelectorAll(".form").forEach(f => f.classList.add("hidden"));
  document.getElementById(formId).classList.remove("hidden");

  // Tạo lại captcha mới
  if (formId === "loginForm") {
    generateCaptcha("loginCaptcha");
  } else {
    generateCaptcha("registerCaptcha");
  }
}

// Tạo captcha ngẫu nhiên (5 ký tự số + chữ)
function generateCaptcha(elementId) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let captcha = "";
  for (let i = 0; i < 5; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  document.getElementById(elementId).innerText = captcha;
}

// Khi tải trang, tạo captcha mặc định
window.onload = function() {
  generateCaptcha("loginCaptcha");
  generateCaptcha("registerCaptcha");
};

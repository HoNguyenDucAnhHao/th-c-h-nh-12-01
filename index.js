const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

// Dữ liệu tài khoản demo (trong thực tế nên lưu trong database và hash password)
const users = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "user", password: "user123", role: "user" }
];

// Route GET /login - Hiển thị trang đăng nhập
app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Route POST /login - Xử lý đăng nhập
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Validate dữ liệu đầu vào
  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu"
    });
  }

  // Validate độ dài
  if (username.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Tên đăng nhập phải có ít nhất 3 ký tự"
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Mật khẩu phải có ít nhất 6 ký tự"
    });
  }

  // Tìm user trong danh sách
  const user = users.find(
    (u) => u.username === username.trim() && u.password === password
  );

  if (user) {
    // Đăng nhập thành công
    return res.json({
      success: true,
      message: `Đăng nhập thành công! Chào mừng ${user.username}`,
      redirectUrl: "/dashboard",
      user: {
        username: user.username,
        role: user.role
      }
    });
  } else {
    // Đăng nhập thất bại
    return res.status(401).json({
      success: false,
      message: "Tên đăng nhập hoặc mật khẩu không đúng"
    });
  }
});

// Route dashboard - Trang sau khi đăng nhập thành công
app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

// Route trang chủ
app.get("/", (req, res) => {
  res.redirect("/login");
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/login`);
});

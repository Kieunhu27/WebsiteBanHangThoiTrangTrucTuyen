require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');

// Kết nối MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

const path = require('path');

// Serve static files (frontend)
app.use(express.static(path.join(__dirname, '../frontend')));

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/admin.html'));
});

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/danhmuc', require('./routes/danhMuc'));
app.use('/api/sanpham', require('./routes/sanPham'));
app.use('/api/donhang', require('./routes/donHang'));
app.use('/api/khachhang', require('./routes/khachHang'));
app.use('/api/danhgia', require('./routes/danhGia'));
app.use('/api/khuyenmai', require('./routes/khuyenMai'));
app.use('/api/thongke', require('./routes/thongKe'));
app.use('/api/chatbot', require('./routes/chatbot'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API đang hoạt động', db: 'QuanLyBanQuanAo' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} không tồn tại` });
});

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại: http://localhost:${PORT}`);
  console.log(`📊 Admin dashboard: http://localhost:${PORT}/admin`);
  console.log(`🔑 API Admin login: POST http://localhost:${PORT}/api/auth/login`);
});

module.exports = app;

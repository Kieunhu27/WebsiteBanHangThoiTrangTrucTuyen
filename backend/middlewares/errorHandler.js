// Middleware xử lý lỗi tập trung
const errorHandler = (err, req, res, next) => {
  console.error('❌ Lỗi:', err.message);

  // Lỗi validation từ Mongoose
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu không hợp lệ',
      errors: messages
    });
  }

  // Lỗi trùng key (duplicate)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(400).json({
      success: false,
      message: `Trường '${field}' đã tồn tại trong hệ thống`
    });
  }

  // Lỗi cast ObjectId
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'ID không đúng định dạng'
    });
  }

  // Lỗi mặc định
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Lỗi máy chủ nội bộ'
  });
};

module.exports = errorHandler;

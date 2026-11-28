const mongoose = require('mongoose');

const KhachHangSchema = new mongoose.Schema({
  _id: { type: String },
  ho_ten: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  so_dien_thoai: { type: String, required: true, trim: true },
  dia_chi: { type: String, required: true, trim: true },
  hang_tv: {
    type: String,
    enum: ['Thường', 'Bạc', 'Vàng', 'Kim cương'],
    default: 'Thường'
  },
  // Trường bổ sung cho xác thực - không thay đổi dữ liệu gốc
  mat_khau: { type: String, select: false },
  ngay_tao: { type: Date, default: Date.now }
}, {
  _id: false,
  versionKey: false,
  collection: 'khachhang'
});

const bcrypt = require('bcryptjs');

KhachHangSchema.index({ email: 1 }, { unique: true });

KhachHangSchema.methods.comparePassword = async function(candidatePassword) {
  if (!this.mat_khau) return false;
  return await bcrypt.compare(candidatePassword, this.mat_khau);
};

module.exports = mongoose.model('KhachHang', KhachHangSchema);

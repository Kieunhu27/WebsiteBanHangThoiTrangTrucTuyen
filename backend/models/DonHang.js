const mongoose = require('mongoose');

// Chi tiết từng sản phẩm trong đơn hàng
const ChiTietDonHangSchema = new mongoose.Schema({
  sanpham_id: { type: String, required: true },
  ten_sanpham: { type: String, required: true },
  size: { type: String },
  mau: { type: String },
  so_luong: { type: Number, required: true, min: 1 },
  don_gia: { type: Number, required: true, min: 0 },
  thanh_tien: { type: Number, required: true, min: 0 }
}, { _id: false });

const DonHangSchema = new mongoose.Schema({
  _id: { type: String },
  khachhang_id: { type: String, required: true },
  ngay_dat: { type: Date, default: Date.now },
  chi_tiet: { type: [ChiTietDonHangSchema], required: true },
  tong_tien: { type: Number, required: true, min: 0 },
  trang_thai: {
    type: String,
    enum: ['Chờ xác nhận', 'Đang giao', 'Đã giao', 'Đã hủy'],
    default: 'Chờ xác nhận'
  },
  // Thông tin người nhận (bổ sung khi đặt hàng qua website)
  ten_nguoi_nhan: { type: String },
  so_dien_thoai_nhan: { type: String },
  dia_chi_giao: { type: String },
  ma_giam_gia: { type: String },
  so_tien_giam: { type: Number, default: 0 }
}, {
  _id: false,
  versionKey: false,
  collection: 'donhang'
});

DonHangSchema.index({ khachhang_id: 1 });
DonHangSchema.index({ trang_thai: 1 });
DonHangSchema.index({ ngay_dat: -1 });

module.exports = mongoose.model('DonHang', DonHangSchema);

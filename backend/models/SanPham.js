const mongoose = require('mongoose');

// Schema cho biến thể sản phẩm (size, màu, tồn kho)
const BienTheSchema = new mongoose.Schema({
  size: { type: String, required: true },
  mau: { type: String, required: true },
  ton_kho: { type: Number, required: true, min: 0, default: 0 }
}, { _id: false });

const SanPhamSchema = new mongoose.Schema({
  _id: { type: String },
  ten_sanpham: { type: String, required: true, trim: true },
  danhmuc_id: { type: String, required: true },
  gia_ban: { type: Number, required: true, min: 0 },
  bien_the: { type: [BienTheSchema], default: [] },
  mo_ta: { type: String, default: '' },
  hinh_anh: { type: String, default: '' },
  trang_thai: {
    type: String,
    enum: ['Đang bán', 'Ngừng bán', 'Hết hàng'],
    default: 'Đang bán'
  }
}, {
  _id: false,
  versionKey: false,
  collection: 'sanpham'
});

// Index để tìm kiếm nhanh hơn
SanPhamSchema.index({ ten_sanpham: 'text', mo_ta: 'text' });
SanPhamSchema.index({ danhmuc_id: 1 });
SanPhamSchema.index({ gia_ban: 1 });
SanPhamSchema.index({ trang_thai: 1 });

module.exports = mongoose.model('SanPham', SanPhamSchema);

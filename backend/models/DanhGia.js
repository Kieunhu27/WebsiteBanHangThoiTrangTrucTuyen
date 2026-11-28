const mongoose = require('mongoose');

const DanhGiaSchema = new mongoose.Schema({
  _id: { type: String },
  sanpham_id: { type: String, required: true },
  khachhang_id: { type: String, required: true },
  so_sao: { type: Number, required: true, min: 1, max: 5 },
  noi_dung: { type: String, default: '' },
  ngay_danh_gia: { type: Date, default: Date.now }
}, {
  _id: false,
  versionKey: false,
  collection: 'danhgia'
});

DanhGiaSchema.index({ sanpham_id: 1 });
DanhGiaSchema.index({ khachhang_id: 1 });

module.exports = mongoose.model('DanhGia', DanhGiaSchema);

const mongoose = require('mongoose');

const KhuyenMaiSchema = new mongoose.Schema({
  _id: { type: String },
  ma_giam_gia: { type: String, required: true, trim: true, uppercase: true },
  gia_tri_giam: { type: Number, required: true, min: 0 },
  ngay_bat_dau: { type: Date, required: true },
  ngay_ket_thuc: { type: Date, required: true }
}, {
  _id: false,
  versionKey: false,
  collection: 'khuyenmai'
});

KhuyenMaiSchema.index({ ma_giam_gia: 1 }, { unique: true });

module.exports = mongoose.model('KhuyenMai', KhuyenMaiSchema);

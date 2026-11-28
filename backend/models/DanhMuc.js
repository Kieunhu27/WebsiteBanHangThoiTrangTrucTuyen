const mongoose = require('mongoose');

const DanhMucSchema = new mongoose.Schema({
  _id: { type: String },
  ten_danh_muc: { type: String, required: true, trim: true },
  mo_ta: { type: String, default: '' }
}, {
  _id: false,
  versionKey: false,
  collection: 'danhmuc'
});

module.exports = mongoose.model('DanhMuc', DanhMucSchema);

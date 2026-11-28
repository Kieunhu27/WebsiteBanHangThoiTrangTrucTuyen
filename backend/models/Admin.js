const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Model admin riêng biệt - không thuộc 6 collection gốc của đồ án
const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  ho_ten: { type: String, default: 'Quản trị viên' },
  ngay_tao: { type: Date, default: Date.now }
}, {
  versionKey: false,
  collection: 'admin'
});

// Hash mật khẩu trước khi lưu
AdminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// So sánh mật khẩu
AdminSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('Admin', AdminSchema);

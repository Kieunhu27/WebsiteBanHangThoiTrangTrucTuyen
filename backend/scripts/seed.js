require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DanhMuc = require('../models/DanhMuc');
const SanPham = require('../models/SanPham');
const KhachHang = require('../models/KhachHang');
const DonHang = require('../models/DonHang');
const DanhGia = require('../models/DanhGia');
const KhuyenMai = require('../models/KhuyenMai');
const Admin = require('../models/Admin');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/QuanLyBanQuanAo';

async function seedData() {
  try {
    console.log('🔄 Đang kết nối MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Đã kết nối MongoDB thành công');

    const rootDir = path.join(__dirname, '../../');
    const databaseDir = path.join(rootDir, 'database');

    const files = [
      { file: 'danhmuc_QuanLyBanQuanAo.json', model: DanhMuc, name: 'Danh mục' },
      { file: 'sanpham_QuanLyBanQuanAo.json', model: SanPham, name: 'Sản phẩm' },
      { file: 'khachhang_QuanLyBanQuanAo.json', model: KhachHang, name: 'Khách hàng' },
      { file: 'donhang_QuanLyBanQuanAo.json', model: DonHang, name: 'Đơn hàng' },
      { file: 'danhgia_QuanLyBanQuanAo.json', model: DanhGia, name: 'Đánh giá' },
      { file: 'khuyenmai_QuanLyBanQuanAo.json', model: KhuyenMai, name: 'Khuyến mãi' }
    ];

    for (const item of files) {
      let filePath = path.join(databaseDir, item.file);
      if (!fs.existsSync(filePath)) {
        filePath = path.join(rootDir, item.file);
      }
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '');
        const data = JSON.parse(raw);

        // Xóa các index lỗi/cũ ngoài luồng (như customerId_1_idempotencyKey_1)
        try {
          await item.model.collection.dropIndexes();
        } catch (idxErr) {
          // Bỏ qua nếu collection mới hoặc chưa có index
        }

        // Nếu là Sản phẩm, xóa sạch dữ liệu cũ theo yêu cầu người dùng để nạp mới hoàn toàn
        if (item.name === 'Sản phẩm') {
          await item.model.deleteMany({});
          console.log('🧹 Đã xóa toàn bộ dữ liệu sản phẩm cũ.');
        }

        // Chuyển đổi ngày tháng nếu có
        const formattedData = data.map(doc => {
          if (doc.ngay_dat) doc.ngay_dat = new Date(doc.ngay_dat);
          if (doc.ngay_tao) doc.ngay_tao = new Date(doc.ngay_tao);
          if (doc.ngay_danh_gia) doc.ngay_danh_gia = new Date(doc.ngay_danh_gia);
          if (doc.ngay_bat_dau) doc.ngay_bat_dau = new Date(doc.ngay_bat_dau);
          if (doc.ngay_ket_thuc) doc.ngay_ket_thuc = new Date(doc.ngay_ket_thuc);
          return doc;
        });

        // Nạp từng bản ghi
        for (const doc of formattedData) {
          await item.model.findByIdAndUpdate(doc._id, doc, { upsert: true, new: true, setDefaultsOnInsert: true });
        }

        // Đồng bộ lại index chuẩn theo Schema
        await item.model.syncIndexes().catch(() => {});

        console.log(`✅ Đã nạp ${formattedData.length} ${item.name}`);
      } else {
        console.warn(`⚠️ Không tìm thấy file: ${item.file}`);
      }
    }

    // Tạo tài khoản Admin mặc định
    const adminUser = process.env.ADMIN_USERNAME || 'admin';
    const adminPass = process.env.ADMIN_PASSWORD || 'admin123';
    const existingAdmin = await Admin.findOne({ username: adminUser });
    if (!existingAdmin) {
      await Admin.create({
        username: adminUser,
        password: adminPass,
        ho_ten: 'Quản Trị Viên Hệ Thống',
        email: 'admin@velour.vn',
        vai_tro: 'superadmin'
      });
      console.log(`✅ Đã tạo tài khoản admin mặc định: ${adminUser} / ${adminPass}`);
    } else {
      console.log(`ℹ️ Tài khoản admin '${adminUser}' đã tồn tại.`);
    }

    console.log('🎉 Hoàn tất quá trình seed dữ liệu!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi seed dữ liệu:', error);
    process.exit(1);
  }
}

seedData();

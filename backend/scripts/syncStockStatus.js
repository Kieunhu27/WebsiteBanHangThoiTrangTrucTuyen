const mongoose = require('mongoose');
require('dotenv').config();

async function syncStockStatus() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/QuanLyBanQuanAo', {
      serverSelectionTimeoutMS: 5000
    });
    console.log('MongoDB connected');

    const SanPham = mongoose.model('SanPham', new mongoose.Schema({}, { strict: false }), 'sanpham');
    const sps = await SanPham.find({}).lean();
    console.log('Total products in database:', sps.length);

    let updatedToOutOfStock = 0;
    let updatedToInStock = 0;

    for (const sp of sps) {
      const totalStock = (sp.bien_the || []).reduce((sum, b) => sum + Math.max(0, b.ton_kho || 0), 0);
      
      if (totalStock <= 0) {
        if (sp.trang_thai !== 'Hết hàng') {
          console.log(`[OUT OF STOCK] ${sp._id}: "${sp.ten_sanpham}" (stock = ${totalStock}, was '${sp.trang_thai}') -> 'Hết hàng'`);
          await SanPham.updateOne({ _id: sp._id }, { $set: { trang_thai: 'Hết hàng' } });
          updatedToOutOfStock++;
        }
      } else {
        if (sp.trang_thai === 'Hết hàng') {
          console.log(`[IN STOCK] ${sp._id}: "${sp.ten_sanpham}" (stock = ${totalStock}) -> 'Đang bán'`);
          await SanPham.updateOne({ _id: sp._id }, { $set: { trang_thai: 'Đang bán' } });
          updatedToInStock++;
        }
      }
    }

    console.log(`\nSummary:\n- Updated to 'Hết hàng': ${updatedToOutOfStock}\n- Updated to 'Đang bán': ${updatedToInStock}`);
    process.exit(0);
  } catch (error) {
    console.error('Error syncing stock status:', error);
    process.exit(1);
  }
}

syncStockStatus();
